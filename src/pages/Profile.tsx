import { useState, useEffect } from "react";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Checkbox } from "@/components/ui/checkbox";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Link2, Calendar, Stethoscope, Settings, FileText, Loader2, MapPin, ExternalLink, Star } from "lucide-react";
import { authAPI, devicesAPI, scansAPI, appointmentsAPI, kiosksAPI, doctorsAPI } from "@/lib/api";
import { toast } from "@/hooks/use-toast";
import { useNavigate } from "react-router-dom";

const Profile = () => {
  const navigate = useNavigate();
  const [deviceId, setDeviceId] = useState("");
  const [isDeviceLinked, setIsDeviceLinked] = useState(false);
  const [devices, setDevices] = useState<any[]>([]);
  const [scans, setScans] = useState<any[]>([]);
  const [appointments, setAppointments] = useState<any[]>([]);
  const [kiosks, setKiosks] = useState<any[]>([]);
  const [doctors, setDoctors] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  
  // Profile settings state
  const [profileData, setProfileData] = useState({
    name: "",
    email: "",
    phone: "",
    gender: "" as "male" | "female" | "other" | "prefer-not-to-say" | "",
    age: "",
    newsletterSubscription: false,
  });
  const [profileErrors, setProfileErrors] = useState<{ [key: string]: string }>({});

  const fetchProfileData = async () => {
    try {
      setLoading(true);
      const [userData, devicesData, scansData, appointmentsData, kiosksData, doctorsData] = await Promise.all([
        authAPI.getProfile().catch((err) => { console.error('Profile error:', err); return null; }),
        devicesAPI.getDevices().catch((err) => { console.error('Devices error:', err); return []; }),
        scansAPI.getScans().catch((err) => { console.error('Scans error:', err); return []; }),
        appointmentsAPI.getAppointments().catch((err) => { console.error('Appointments error:', err); return []; }),
        kiosksAPI.getKiosks().catch((err) => { console.error('Kiosks error:', err); return []; }),
        doctorsAPI.getDoctors().catch((err) => { console.error('Doctors error:', err); return []; })
      ]);

      if (userData) {
        setProfileData({
          name: userData.name || "",
          email: userData.email || "",
          phone: userData.phone || "",
          gender: userData.gender || "",
          age: userData.age?.toString() || "",
          newsletterSubscription: userData.newsletterSubscription || false,
        });
      }

      setDevices(devicesData || []);
      setIsDeviceLinked(devicesData && devicesData.length > 0);
      if (devicesData && devicesData.length > 0) {
        setDeviceId(devicesData[0].deviceId);
      }

      setScans(scansData || []);
      setAppointments(appointmentsData || []);
      setKiosks(kiosksData || []);
      setDoctors(doctorsData || []);
      
      // Debug: Log data
      console.log('Scans data:', scansData);
      console.log('Scans count:', scansData?.length || 0);
      console.log('Doctors data:', doctorsData);
      console.log('Doctors count:', doctorsData?.length || 0);
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to load profile data",
        variant: "destructive",
      });
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProfileData();
    
    // Refresh data when page becomes visible (user returns from another page)
    const handleVisibilityChange = () => {
      if (document.visibilityState === 'visible') {
        fetchProfileData();
      }
    };
    
    // Listen for storage events (when scan is created in another tab/page)
    const handleStorageChange = (e: StorageEvent) => {
      if (e.key === 'scanCreated' || e.key === 'authToken') {
        fetchProfileData();
      }
    };
    
    document.addEventListener('visibilitychange', handleVisibilityChange);
    window.addEventListener('storage', handleStorageChange);
    window.addEventListener('focus', fetchProfileData);
    
    return () => {
      document.removeEventListener('visibilitychange', handleVisibilityChange);
      window.removeEventListener('storage', handleStorageChange);
      window.removeEventListener('focus', fetchProfileData);
    };
  }, []);

  const handleLinkDevice = async (e: React.FormEvent) => {
    e.preventDefault();
    try {
      const device = await devicesAPI.linkDevice(deviceId);
      setDevices([...devices, device]);
      setIsDeviceLinked(true);
      toast({
        title: "Success",
        description: "Device linked successfully!",
      });
    } catch (error: any) {
      toast({
        title: "Error",
        description: error.message || "Failed to link device",
        variant: "destructive",
      });
    }
  };

  const handleSaveProfile = (e: React.FormEvent) => {
    e.preventDefault();
    setProfileErrors({});
    // Form submitted successfully
  };

  return (
    <div className="min-h-screen">
      <Navigation />
      
      <div className="pt-24 pb-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="max-w-5xl mx-auto">
            <div className="mb-8 relative">
              <div className="absolute inset-0 gradient-hero opacity-20 blur-2xl" />
              <div className="relative z-10">
                <h1 className="text-3xl md:text-5xl font-bold mb-4 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
                  My Dashboard
                </h1>
                <p className="text-muted-foreground">Manage your devices, scans, and appointments</p>
              </div>
            </div>
            
            <Tabs defaultValue="device" className="space-y-8">
              <TabsList className="grid w-full grid-cols-2 md:grid-cols-5">
                <TabsTrigger value="device">Device</TabsTrigger>
                <TabsTrigger value="scans">Scans</TabsTrigger>
                <TabsTrigger value="kiosks">Kiosks</TabsTrigger>
                <TabsTrigger value="appointments">Doctors</TabsTrigger>
                <TabsTrigger value="settings">Settings</TabsTrigger>
              </TabsList>

              {/* Device Management */}
              <TabsContent value="device" className="space-y-6">
                {loading ? (
                  <div className="flex items-center justify-center py-8">
                    <Loader2 className="w-6 h-6 animate-spin text-primary" />
                  </div>
                ) : isDeviceLinked && devices.length > 0 ? (
                  devices.map((device) => (
                    <Card key={device._id} className="p-6 mb-4">
                      <div className="flex items-start justify-between mb-6">
                        <div>
                          <h3 className="font-semibold mb-1">{device.deviceType || 'NIVARA Pro'}</h3>
                          <p className="text-sm text-muted-foreground">Device ID: {device.deviceId}</p>
                          {device.serialNumber && (
                            <p className="text-sm text-muted-foreground">Serial: {device.serialNumber}</p>
                          )}
                        </div>
                        <div className={`px-3 py-1 rounded-full text-sm ${
                          device.status === 'active' 
                            ? 'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300'
                            : 'bg-gray-100 text-gray-700 dark:bg-gray-800 dark:text-gray-300'
                        }`}>
                          {device.status === 'active' ? 'Connected' : device.status}
                        </div>
                      </div>
                      
                      <div className="grid md:grid-cols-3 gap-4 mb-6">
                        <div>
                          <p className="text-sm text-muted-foreground mb-1">Activation Date</p>
                          <p className="font-medium">
                            {new Date(device.activationDate).toLocaleDateString()}
                          </p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground mb-1">Warranty Status</p>
                          <p className="font-medium">
                            {device.warranty?.status === 'active' 
                              ? `Active (${Math.ceil((new Date(device.warranty.endDate).getTime() - Date.now()) / (1000 * 60 * 60 * 24))} days left)`
                              : device.warranty?.status || 'N/A'}
                          </p>
                        </div>
                        <div>
                          <p className="text-sm text-muted-foreground mb-1">Last Sync</p>
                          <p className="font-medium">
                            {device.lastSync 
                              ? new Date(device.lastSync).toLocaleString()
                              : 'Never'}
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex gap-2">
                        <Button variant="outline" size="sm">Troubleshooting</Button>
                        <Button variant="outline" size="sm">Unlink Device</Button>
                      </div>
                    </Card>
                  ))
                ) : (
                  <Card className="p-8">
                    <div className="flex items-center gap-3 mb-6">
                      <div className="w-10 h-10 rounded-lg bg-primary/10 flex items-center justify-center">
                        <Link2 className="w-5 h-5 text-primary" />
                      </div>
                      <div>
                        <h2 className="text-xl font-semibold">Link Your NIVARA Device</h2>
                        <p className="text-muted-foreground text-sm">Enter your unique device ID to get started</p>
                      </div>
                    </div>
                    
                    <form onSubmit={handleLinkDevice} className="space-y-4 max-w-md">
                      <div className="space-y-2">
                        <Label htmlFor="deviceId">Device ID</Label>
                        <Input
                          id="deviceId"
                          placeholder="NIVARA-XXXX-XXXX-XXXX"
                          value={deviceId}
                          onChange={(e) => setDeviceId(e.target.value)}
                          required
                          disabled={loading}
                        />
                        <p className="text-sm text-muted-foreground">
                          Find this on the back of your device or in the included documentation.
                        </p>
                      </div>
                      
                      <Button type="submit" disabled={loading}>
                        {loading ? (
                          <>
                            <Loader2 className="mr-2 h-4 w-4 animate-spin" />
                            Linking...
                          </>
                        ) : (
                          'Link Device'
                        )}
                      </Button>
                    </form>
                  </Card>
                )}
              </TabsContent>

              {/* Scan History */}
              <TabsContent value="scans" className="space-y-4">
                <Card className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <FileText className="w-5 h-5 text-primary" />
                      <h2 className="text-xl font-semibold">Scan History</h2>
                    </div>
                    <div className="flex gap-2">
                      <Button onClick={fetchProfileData} size="sm" variant="outline">
                        Refresh
                      </Button>
                      <Button onClick={() => navigate('/demo')} size="sm">
                        New Scan
                      </Button>
                    </div>
                  </div>
                  
                  {loading ? (
                    <div className="flex items-center justify-center py-8">
                      <Loader2 className="w-6 h-6 animate-spin text-primary" />
                    </div>
                  ) : scans.length > 0 ? (
                    <div className="space-y-4">
                      {scans.map((scan) => (
                        <Card key={scan._id} className="p-4 hover-lift border-2 border-transparent hover:border-primary/10 transition-smooth">
                          <div className="flex items-start gap-4">
                            {scan.imagePath ? (
                              <img 
                                src={scansAPI.getImageUrl(scan.imagePath)} 
                                alt="Scan" 
                                className="w-20 h-20 rounded-lg object-cover border border-border"
                              />
                            ) : (
                              <div className="w-20 h-20 rounded-lg bg-muted flex items-center justify-center flex-shrink-0">
                                <FileText className="w-8 h-8 text-muted-foreground" />
                              </div>
                            )}
                            <div className="flex-1 min-w-0">
                              <p className="font-semibold text-lg mb-1">
                                {scan.analysisResult?.predictions?.[0]?.condition || 'Skin Scan'}
                              </p>
                              <p className="text-sm text-muted-foreground mb-2">
                                {new Date(scan.createdAt).toLocaleDateString()} at {new Date(scan.createdAt).toLocaleTimeString()}
                              </p>
                              {scan.analysisResult?.predictions?.[0] && (
                                <p className="text-sm text-muted-foreground mb-2">
                                  Confidence: <span className="font-medium text-primary">
                                    {(scan.analysisResult.predictions[0].confidence * 100).toFixed(1)}%
                                  </span>
                                </p>
                              )}
                              {scan.analysisResult?.severity && (
                                <div className="flex items-center gap-2 mt-2">
                                  <span className="text-xs font-medium">Severity:</span>
                                  <span className={`text-xs font-semibold px-2 py-1 rounded-full ${
                                    scan.analysisResult.severity === 'high' ? 'bg-red-100 text-red-700 dark:bg-red-900 dark:text-red-300' :
                                    scan.analysisResult.severity === 'medium' ? 'bg-yellow-100 text-yellow-700 dark:bg-yellow-900 dark:text-yellow-300' :
                                    'bg-green-100 text-green-700 dark:bg-green-900 dark:text-green-300'
                                  }`}>
                                    {scan.analysisResult.severity.toUpperCase()}
                                  </span>
                                </div>
                              )}
                              {scan.isTrial && (
                                <span className="inline-block mt-2 text-xs px-2 py-1 bg-primary/10 text-primary rounded-full">
                                  Trial Scan
                                </span>
                              )}
                            </div>
                            <Button size="sm" variant="outline" className="flex-shrink-0">
                              View Details
                            </Button>
                          </div>
                        </Card>
                      ))}
                    </div>
                  ) : (
                    <div className="text-center py-12">
                      <FileText className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground mb-4">No scans found. Upload an image to get started.</p>
                      <Button onClick={() => navigate('/demo')}>
                        Try Free Demo
                      </Button>
                    </div>
                  )}
                </Card>
              </TabsContent>

              {/* Kiosk Bookings */}
              <TabsContent value="kiosks" className="space-y-4">
                <Card className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <MapPin className="w-5 h-5 text-primary" />
                      <h2 className="text-xl font-semibold">Available Kiosks</h2>
                    </div>
                    <Button onClick={() => navigate('/kiosks')} size="sm" variant="outline">
                      View All <ExternalLink className="w-4 h-4 ml-2" />
                    </Button>
                  </div>
                  
                  {loading ? (
                    <div className="flex items-center justify-center py-8">
                      <Loader2 className="w-6 h-6 animate-spin text-primary" />
                    </div>
                  ) : kiosks.length > 0 ? (
                    <div className="space-y-4">
                      {kiosks.slice(0, 5).map((kiosk) => {
                        const kioskAppointments = appointments.filter(apt => 
                          apt.type === 'kiosk' && apt.kioskId === kiosk._id
                        );
                        return (
                          <Card key={kiosk._id} className="p-4 hover-lift border-2 border-transparent hover:border-primary/10 transition-smooth">
                            <div className="flex items-start justify-between">
                              <div className="flex-1">
                                <div className="flex items-start gap-3 mb-2">
                                  <div className="w-12 h-12 rounded-lg gradient-primary flex items-center justify-center flex-shrink-0">
                                    <MapPin className="w-6 h-6 text-white" />
                                  </div>
                                  <div className="flex-1">
                                    <p className="font-semibold text-lg">{kiosk.name}</p>
                                    <p className="text-sm text-muted-foreground mb-1">{kiosk.type}</p>
                                    <p className="text-sm text-muted-foreground">
                                      {kiosk.address?.street}, {kiosk.address?.city}, {kiosk.address?.state}
                                    </p>
                                    {kiosk.contact?.phone && (
                                      <p className="text-sm text-muted-foreground mt-1">
                                        📞 {kiosk.contact.phone}
                                      </p>
                                    )}
                                  </div>
                                </div>
                                {kioskAppointments.length > 0 && (
                                  <div className="mt-3 pt-3 border-t border-border">
                                    <p className="text-sm font-medium mb-2">Your Appointments:</p>
                                    {kioskAppointments.map((apt) => (
                                      <div key={apt._id} className="text-sm text-muted-foreground mb-1">
                                        {new Date(apt.scheduledAt).toLocaleString()} - <span className="font-medium">{apt.status}</span>
                                      </div>
                                    ))}
                                  </div>
                                )}
                              </div>
                              <Button size="sm" variant="outline" className="ml-4 flex-shrink-0">
                                Book Appointment
                              </Button>
                            </div>
                          </Card>
                        );
                      })}
                      {kiosks.length > 5 && (
                        <div className="text-center pt-4">
                          <Button variant="outline" onClick={() => navigate('/kiosks')}>
                            View All {kiosks.length} Kiosks
                          </Button>
                        </div>
                      )}
                    </div>
                  ) : (
                    <div className="text-center py-12">
                      <MapPin className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground mb-4">No kiosks available.</p>
                      <Button onClick={() => navigate('/kiosks')}>Find Nearby Kiosk</Button>
                    </div>
                  )}
                </Card>
              </TabsContent>

              {/* Doctor Appointments */}
              <TabsContent value="appointments" className="space-y-4">
                <Card className="p-6">
                  <div className="flex items-center justify-between mb-6">
                    <div className="flex items-center gap-3">
                      <Stethoscope className="w-5 h-5 text-primary" />
                      <h2 className="text-xl font-semibold">Available Doctors</h2>
                    </div>
                    <Button size="sm" variant="outline">Book Consultation</Button>
                  </div>
                  
                  {loading ? (
                    <div className="flex items-center justify-center py-8">
                      <Loader2 className="w-6 h-6 animate-spin text-primary" />
                    </div>
                  ) : doctors && doctors.length > 0 ? (
                    <div className="space-y-4">
                      {doctors.map((doctor) => {
                        const doctorAppointments = appointments.filter(apt => 
                          (apt.type === 'dermatologist' || apt.type === 'consultation') && 
                          apt.doctorId === doctor._id
                        );
                        return (
                          <Card key={doctor._id} className="p-4 hover-lift border-2 border-transparent hover:border-primary/10 transition-smooth">
                            <div className="flex items-start justify-between">
                              <div className="flex items-start gap-4 flex-1">
                                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-primary to-primary/80 flex items-center justify-center flex-shrink-0">
                                  <Stethoscope className="w-8 h-8 text-white" />
                                </div>
                                <div className="flex-1">
                                  <div className="flex items-center gap-2 mb-1">
                                    <p className="font-semibold text-lg">{doctor.name}</p>
                                    {doctor.verified && (
                                      <span className="text-xs px-2 py-0.5 bg-green-100 text-green-700 rounded-full">Verified</span>
                                    )}
                                  </div>
                                  <p className="text-sm text-muted-foreground mb-2">{doctor.specialization}</p>
                                  {doctor.rating && (
                                    <div className="flex items-center gap-1 mb-2">
                                      <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
                                      <span className="text-sm font-medium">{doctor.rating.average.toFixed(1)}</span>
                                      <span className="text-xs text-muted-foreground">({doctor.rating.count} reviews)</span>
                                    </div>
                                  )}
                                  {doctor.location && (
                                    <p className="text-sm text-muted-foreground mb-1">
                                      <MapPin className="w-3 h-3 inline mr-1" />
                                      {doctor.location.clinic}, {doctor.location.address?.city}
                                    </p>
                                  )}
                                  {doctor.consultationFee && (
                                    <p className="text-sm font-medium text-primary mb-2">
                                      Consultation Fee: ${doctor.consultationFee}
                                    </p>
                                  )}
                                  {doctorAppointments.length > 0 && (
                                    <div className="mt-3 pt-3 border-t border-border">
                                      <p className="text-sm font-medium mb-2">Your Appointments:</p>
                                      {doctorAppointments.map((apt) => (
                                        <div key={apt._id} className="text-sm text-muted-foreground mb-1">
                                          {new Date(apt.scheduledAt).toLocaleString()} - <span className="font-medium">{apt.status}</span>
                                        </div>
                                      ))}
                                    </div>
                                  )}
                                </div>
                              </div>
                              <Button size="sm" variant="outline" className="ml-4 flex-shrink-0">
                                Book Appointment
                              </Button>
                            </div>
                          </Card>
                        );
                      })}
                    </div>
                  ) : (
                    <div className="text-center py-12">
                      <Stethoscope className="w-12 h-12 text-muted-foreground mx-auto mb-4" />
                      <p className="text-muted-foreground mb-4">No doctors available.</p>
                      <Button>Book Consultation</Button>
                    </div>
                  )}
                </Card>
              </TabsContent>

              {/* Settings */}
              <TabsContent value="settings" className="space-y-4">
                <Card className="p-6">
                  <div className="flex items-center gap-3 mb-6">
                    <Settings className="w-5 h-5 text-primary" />
                    <h2 className="text-xl font-semibold">Account Settings</h2>
                  </div>
                  
                  <form onSubmit={handleSaveProfile} className="space-y-4 max-w-2xl">
                      <div className="space-y-2">
                        <Label htmlFor="profile-name">Full Name</Label>
                        <Input
                          id="profile-name"
                          placeholder="John Doe"
                          value={profileData.name}
                          onChange={(e) => {
                            setProfileData({ ...profileData, name: e.target.value });
                            setProfileErrors({ ...profileErrors, name: "" });
                          }}
                          required
                        />
                        {profileErrors.name && (
                          <p className="text-sm text-destructive">{profileErrors.name}</p>
                        )}
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="profile-email">Email</Label>
                        <Input
                          id="profile-email"
                          type="email"
                          placeholder="you@example.com"
                          value={profileData.email}
                          disabled
                          className="bg-muted"
                        />
                        <p className="text-xs text-muted-foreground">
                          Email cannot be changed. Contact support if you need to update your email.
                        </p>
                      </div>

                      <div className="space-y-2">
                        <Label htmlFor="profile-phone">Phone Number</Label>
                        <Input
                          id="profile-phone"
                          type="tel"
                          placeholder="+1 (555) 123-4567"
                          value={profileData.phone}
                          onChange={(e) => {
                            setProfileData({ ...profileData, phone: e.target.value });
                            setProfileErrors({ ...profileErrors, phone: "" });
                          }}
                        />
                        {profileErrors.phone && (
                          <p className="text-sm text-destructive">{profileErrors.phone}</p>
                        )}
                      </div>

                      <div className="grid grid-cols-2 gap-4">
                        <div className="space-y-2">
                          <Label htmlFor="profile-gender">Gender</Label>
                          <Select
                            value={profileData.gender || undefined}
                            onValueChange={(value) => {
                              setProfileData({ ...profileData, gender: value as any });
                              setProfileErrors({ ...profileErrors, gender: "" });
                            }}
                          >
                            <SelectTrigger id="profile-gender">
                              <SelectValue placeholder="Select gender (optional)" />
                            </SelectTrigger>
                            <SelectContent>
                              <SelectItem value="male">Male</SelectItem>
                              <SelectItem value="female">Female</SelectItem>
                              <SelectItem value="other">Other</SelectItem>
                              <SelectItem value="prefer-not-to-say">Prefer not to say</SelectItem>
                            </SelectContent>
                          </Select>
                          {profileErrors.gender && (
                            <p className="text-sm text-destructive">{profileErrors.gender}</p>
                          )}
                        </div>

                        <div className="space-y-2">
                          <Label htmlFor="profile-age">Age</Label>
                          <Input
                            id="profile-age"
                            type="number"
                            placeholder="25"
                            min="1"
                            max="150"
                            value={profileData.age}
                            onChange={(e) => {
                              setProfileData({ ...profileData, age: e.target.value });
                              setProfileErrors({ ...profileErrors, age: "" });
                            }}
                          />
                          {profileErrors.age && (
                            <p className="text-sm text-destructive">{profileErrors.age}</p>
                          )}
                        </div>
                      </div>

                      <div className="flex items-start space-x-2 pt-2">
                        <Checkbox
                          id="profile-newsletter"
                          checked={profileData.newsletterSubscription}
                          onCheckedChange={(checked) => 
                            setProfileData({ ...profileData, newsletterSubscription: checked as boolean })
                          }
                        />
                        <label htmlFor="profile-newsletter" className="text-sm text-muted-foreground leading-tight cursor-pointer">
                          I would like to receive future updates and newsletters from NIVARA
                        </label>
                      </div>

                      <div className="pt-4">
                        <Button type="submit">
                          Save Changes
                        </Button>
                      </div>
                    </form>
                </Card>
              </TabsContent>
            </Tabs>
          </div>
        </div>
      </div>

      <Footer />
    </div>
  );
};

export default Profile;
