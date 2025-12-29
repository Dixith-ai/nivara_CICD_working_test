import { Card } from "@/components/ui/card";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import { Microscope, Smartphone, Lock, TrendingUp, Users, Shield, CheckCircle } from "lucide-react";
import nivaraDevice from "@/assets/nivara-device.png";

const Features = () => {
  const features = [
    {
      icon: Microscope,
      title: "Advanced Imaging Technology",
      description: "Multi-spectral sensors capture detailed images beyond what the naked eye can see, revealing subsurface skin conditions.",
    },
    {
      icon: Smartphone,
      title: "Intelligent App Integration",
      description: "Seamless connection to your smartphone provides instant analysis, historical tracking, and personalized insights.",
    },
    {
      icon: Lock,
      title: "Privacy & Security First",
      description: "Your health data is encrypted and stored securely. You control who sees your information.",
    },
    {
      icon: TrendingUp,
      title: "Track Changes Over Time",
      description: "Monitor how your skin responds to treatments, environmental factors, and lifestyle changes with detailed history logs.",
    },
    {
      icon: Users,
      title: "Expert Consultations",
      description: "Share scans directly with dermatologists for remote consultations and professional guidance.",
    },
    {
      icon: Shield,
      title: "Medical-Grade Reliability",
      description: "Meets clinical standards for accuracy and safety, developed with input from leading dermatologists.",
    },
  ];

  return (
    <div className="min-h-screen">
      <Navigation />
      
      <div className="pt-24 pb-20">
        {/* Hero */}
        <section className="container mx-auto px-4 sm:px-6 lg:px-8 mb-20">
          <div className="text-center max-w-3xl mx-auto mb-12">
            <h1 className="text-4xl md:text-5xl font-bold mb-6">
              Technology That Empowers Your Skin Health
            </h1>
            <p className="text-lg text-muted-foreground">
              NIVARA combines clinical-grade imaging with consumer-friendly design to give you unprecedented insight into your skin.
            </p>
          </div>
          
          <div className="max-w-4xl mx-auto relative">
            <div className="absolute inset-0 gradient-glow rounded-2xl blur-3xl opacity-30" />
            <img 
              src={nivaraDevice} 
              alt="NIVARA Device Features" 
              className="w-full rounded-2xl shadow-large relative z-10 hover-lift"
            />
          </div>
        </section>

        {/* Features Grid */}
        <section className="container mx-auto px-4 sm:px-6 lg:px-8 mb-20">
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {features.map((feature, index) => (
              <Card key={index} className="p-8 hover-lift border-2 border-transparent hover:border-primary/20 relative overflow-hidden group">
                <div className="absolute inset-0 gradient-hero opacity-0 group-hover:opacity-50 transition-smooth" />
                <div className="relative z-10">
                  <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center mb-6 shadow-colored group-hover:scale-110 transition-bounce">
                    <feature.icon className="w-8 h-8 text-white" />
                  </div>
                  <h3 className="text-xl font-semibold mb-3">{feature.title}</h3>
                  <p className="text-muted-foreground leading-relaxed">{feature.description}</p>
                </div>
              </Card>
            ))}
          </div>
        </section>

        {/* Technical Specs */}
        <section className="bg-muted/30 py-20">
          <div className="container mx-auto px-4 sm:px-6 lg:px-8">
            <h2 className="text-3xl md:text-4xl font-bold mb-12 text-center">
              Technical Specifications
            </h2>
            
            <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
              <Card className="p-8 hover-lift border-2 border-transparent hover:border-primary/10 relative overflow-hidden group">
                <div className="absolute inset-0 gradient-hero opacity-0 group-hover:opacity-30 transition-smooth" />
                <div className="relative z-10">
                  <h3 className="font-semibold mb-6 text-xl flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                    Imaging System
                  </h3>
                  <ul className="space-y-3 text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span>Multi-spectral LED illumination</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span>High-resolution 12MP sensor</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span>Polarized and cross-polarized modes</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span>UV fluorescence capability</span>
                    </li>
                  </ul>
                </div>
              </Card>
              
              <Card className="p-8 hover-lift border-2 border-transparent hover:border-primary/10 relative overflow-hidden group">
                <div className="absolute inset-0 gradient-hero opacity-0 group-hover:opacity-30 transition-smooth" />
                <div className="relative z-10">
                  <h3 className="font-semibold mb-6 text-xl flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                    Device Specs
                  </h3>
                  <ul className="space-y-3 text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span>Compact handheld design (120g)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span>Rechargeable battery (8 hours)</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span>Bluetooth 5.0 connectivity</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span>Medical-grade materials</span>
                    </li>
                  </ul>
                </div>
              </Card>
              
              <Card className="p-8 hover-lift border-2 border-transparent hover:border-primary/10 relative overflow-hidden group">
                <div className="absolute inset-0 gradient-hero opacity-0 group-hover:opacity-30 transition-smooth" />
                <div className="relative z-10">
                  <h3 className="font-semibold mb-6 text-xl flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                    Software Features
                  </h3>
                  <ul className="space-y-3 text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span>Real-time image processing</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span>AI-assisted analysis</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span>Secure cloud storage</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span>Export to healthcare providers</span>
                    </li>
                  </ul>
                </div>
              </Card>
              
              <Card className="p-8 hover-lift border-2 border-transparent hover:border-primary/10 relative overflow-hidden group">
                <div className="absolute inset-0 gradient-hero opacity-0 group-hover:opacity-30 transition-smooth" />
                <div className="relative z-10">
                  <h3 className="font-semibold mb-6 text-xl flex items-center gap-3">
                    <div className="w-2 h-2 rounded-full bg-primary animate-pulse" />
                    Compliance
                  </h3>
                  <ul className="space-y-3 text-muted-foreground">
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span>CE certified</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span>HIPAA compliant data handling</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span>FDA registered facility</span>
                    </li>
                    <li className="flex items-start gap-2">
                      <CheckCircle className="w-5 h-5 text-primary flex-shrink-0 mt-0.5" />
                      <span>ISO 13485 quality standards</span>
                    </li>
                  </ul>
                </div>
              </Card>
            </div>
          </div>
        </section>
      </div>

      <Footer />
    </div>
  );
};

export default Features;
