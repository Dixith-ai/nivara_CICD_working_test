import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { MapPin, Search, Hospital, Building2, Stethoscope, Loader2 } from "lucide-react";
import { kiosksAPI } from "@/lib/api";
import { toast } from "@/hooks/use-toast";

const Kiosks = () => {
  const [searchQuery, setSearchQuery] = useState("");
  const [locations, setLocations] = useState([]);
  const [loading, setLoading] = useState(true);
  const [filterType, setFilterType] = useState("");

  const getIconForType = (type: string) => {
    if (type.includes('Hospital')) return Hospital;
    if (type.includes('Clinic')) return Stethoscope;
    return Building2;
  };

  const formatHours = (hours: any) => {
    if (!hours) return "Hours not available";
    const days = ['monday', 'tuesday', 'wednesday', 'thursday', 'friday', 'saturday', 'sunday'];
    const dayNames = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
    const formatted = days.map((day, idx) => {
      const dayHours = hours[day];
      if (dayHours?.closed) return null;
      if (dayHours?.open && dayHours?.close) {
        return `${dayNames[idx]}: ${dayHours.open}-${dayHours.close}`;
      }
      return null;
    }).filter(Boolean);
    return formatted.length > 0 ? formatted.join(', ') : "Hours not available";
  };

  const formatAddress = (address: any) => {
    if (!address) return "Address not available";
    return `${address.street}, ${address.city}, ${address.state} ${address.zipCode}`;
  };

  useEffect(() => {
    const fetchKiosks = async () => {
      try {
        setLoading(true);
        const params: any = {};
        if (searchQuery) params.search = searchQuery;
        if (filterType) params.type = filterType;
        const data = await kiosksAPI.getKiosks(params);
        setLocations(data);
      } catch (error: any) {
        toast({
          title: "Error",
          description: error.message || "Failed to load kiosks",
          variant: "destructive",
        });
      } finally {
        setLoading(false);
      }
    };

    fetchKiosks();
  }, [searchQuery, filterType]);

  return (
    <div className="min-h-screen">
      <Navigation />
      
      <div className="pt-24 pb-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          {/* Hero */}
          <div className="text-center max-w-3xl mx-auto mb-12 relative">
            <div className="absolute inset-0 gradient-hero opacity-20 blur-3xl" />
            <div className="relative z-10">
              <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-primary/20 to-secondary/20 backdrop-blur-sm px-4 py-2 rounded-full border border-primary/20 shadow-soft mb-6">
                <MapPin className="w-4 h-4 text-primary animate-pulse" />
                <span className="text-sm font-medium text-primary">Find Locations</span>
              </div>
              <h1 className="text-4xl md:text-6xl font-bold mb-6 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
                Find NIVARA Kiosks Near You
              </h1>
              <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
                Access NIVARA devices at partner locations including hospitals, clinics, and community health centers.
              </p>
            </div>
          </div>
            
          {/* Search */}
          <div className="flex gap-2 max-w-md mx-auto mb-12">
            <div className="relative flex-1">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-muted-foreground" />
              <Input
                placeholder="Enter your city or zip code"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10"
              />
            </div>
            <Button>Search</Button>
          </div>

          {/* Map Placeholder */}
          <Card className="p-8 mb-12 bg-muted/30">
            <div className="aspect-video flex items-center justify-center">
              <div className="text-center">
                <MapPin className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                <p className="text-muted-foreground">Interactive map will be displayed here</p>
              </div>
            </div>
          </Card>

          {/* Filter Buttons */}
          <div className="flex flex-wrap gap-2 mb-8">
            <Button 
              variant={filterType === "" ? "default" : "outline"} 
              size="sm"
              onClick={() => setFilterType("")}
            >
              All Locations
            </Button>
            <Button 
              variant={filterType === "Government Hospital" ? "default" : "outline"} 
              size="sm"
              onClick={() => setFilterType("Government Hospital")}
            >
              Government Hospitals
            </Button>
            <Button 
              variant={filterType === "Private Hospital" ? "default" : "outline"} 
              size="sm"
              onClick={() => setFilterType("Private Hospital")}
            >
              Private Hospitals
            </Button>
            <Button 
              variant={filterType === "Dermatology Clinic" ? "default" : "outline"} 
              size="sm"
              onClick={() => setFilterType("Dermatology Clinic")}
            >
              Dermatology Clinics
            </Button>
            <Button 
              variant={filterType === "Community Center" ? "default" : "outline"} 
              size="sm"
              onClick={() => setFilterType("Community Center")}
            >
              Community Centers
            </Button>
          </div>

          {/* Locations List */}
          {loading ? (
            <div className="flex items-center justify-center py-12">
              <Loader2 className="w-8 h-8 animate-spin text-primary" />
            </div>
          ) : locations.length === 0 ? (
            <Card className="p-8 text-center">
              <p className="text-muted-foreground">No kiosks found. Try adjusting your search or filters.</p>
            </Card>
          ) : (
            <div className="grid md:grid-cols-2 gap-6">
              {locations.map((location: any) => {
                const Icon = getIconForType(location.type);
                return (
                  <Card key={location._id} className="p-6 hover-lift border-2 border-transparent hover:border-primary/20 relative overflow-hidden group">
                    <div className="absolute inset-0 gradient-hero opacity-0 group-hover:opacity-30 transition-smooth" />
                    <div className="relative z-10">
                      <div className="flex items-start gap-4">
                        <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center flex-shrink-0 shadow-colored group-hover:scale-110 transition-bounce">
                          <Icon className="w-8 h-8 text-white" />
                        </div>
                        
                        <div className="flex-1">
                          <h3 className="font-semibold mb-1 text-lg">{location.name}</h3>
                          <p className="text-sm text-muted-foreground mb-3 font-medium">{location.type}</p>
                          <p className="text-sm mb-2 flex items-start gap-2">
                            <MapPin className="w-4 h-4 text-primary flex-shrink-0 mt-0.5" />
                            <span className="leading-relaxed">{formatAddress(location.address)}</span>
                          </p>
                          <p className="text-sm text-muted-foreground mb-3">{formatHours(location.hours)}</p>
                          {location.contact?.phone && (
                            <p className="text-sm text-muted-foreground mb-4">📞 {location.contact.phone}</p>
                          )}
                          
                          <div className="flex gap-2">
                            <Button size="sm" className="gradient-primary text-white shadow-colored hover:shadow-glow">
                              Book Appointment
                            </Button>
                            <Button size="sm" variant="outline" className="border-2">
                              View Details
                            </Button>
                          </div>
                        </div>
                      </div>
                    </div>
                  </Card>
                );
              })}
            </div>
          )}
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Kiosks;
