import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { Card } from "@/components/ui/card";
import { ArrowRight, Shield, Sparkles, Users, CheckCircle } from "lucide-react";
import Navigation from "@/components/Navigation";
import Footer from "@/components/Footer";
import heroBackground from "@/assets/hero-background.png";
import nivaraDevice from "@/assets/nivara-device.png";
import deviceInUse from "@/assets/device-in-use.png";

const Landing = () => {
  return (
    <div className="min-h-screen">
      <Navigation />
      
      {/* Hero Section */}
      <section 
        className="relative pt-24 pb-32 overflow-hidden"
        style={{
          backgroundImage: `url(${heroBackground})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      >
        {/* Animated gradient overlay */}
        <div className="absolute inset-0 gradient-hero animate-gradient" />
        <div className="absolute inset-0 bg-background/50 backdrop-blur-sm" />
        
        {/* Decorative elements */}
        <div className="absolute top-20 right-20 w-72 h-72 bg-primary/10 rounded-full blur-3xl animate-pulse-glow" />
        <div className="absolute bottom-20 left-20 w-96 h-96 bg-secondary/10 rounded-full blur-3xl animate-pulse-glow" style={{ animationDelay: '1s' }} />
        
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div className="space-y-8 animate-fade-in-up">
              <div className="inline-flex items-center space-x-2 bg-gradient-to-r from-primary/20 to-secondary/20 backdrop-blur-sm px-4 py-2 rounded-full border border-primary/20 shadow-soft">
                <Sparkles className="w-4 h-4 text-primary animate-pulse" />
                <span className="text-sm font-medium text-primary">Medical-Grade Imaging</span>
              </div>
              
              <h1 className="text-4xl md:text-6xl font-bold leading-tight bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
                Understand Your Skin Like Never Before
              </h1>
              
              <p className="text-lg text-muted-foreground leading-relaxed">
                NIVARA uses advanced imaging technology to help you discover insights about your skin health. Compact, precise, and incredibly easy to use.
              </p>
              
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/signup">
                  <Button size="lg" className="group gradient-primary text-white shadow-colored hover:shadow-glow hover-lift">
                    Get Started
                    <ArrowRight className="ml-2 group-hover:translate-x-1 transition-smooth" />
                  </Button>
                </Link>
                <Link to="/features">
                  <Button size="lg" variant="outline" className="hover-lift border-2">
                    Explore Features
                  </Button>
                </Link>
              </div>
            </div>
            
            <div className="animate-scale-in relative">
              <div className="absolute inset-0 gradient-glow rounded-2xl blur-2xl opacity-50" />
              <img 
                src={nivaraDevice} 
                alt="NIVARA Device" 
                className="w-full rounded-2xl shadow-large relative z-10 hover-lift animate-float"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Why Choose NIVARA?
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Professional-grade technology designed for everyday use, helping you make informed decisions about your skin health.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            <Card className="p-8 hover-lift border-2 border-transparent hover:border-primary/20 relative overflow-hidden group">
              <div className="absolute inset-0 gradient-hero opacity-0 group-hover:opacity-100 transition-smooth" />
              <div className="relative z-10">
                <div className="w-16 h-16 rounded-2xl gradient-primary flex items-center justify-center mb-6 shadow-colored group-hover:scale-110 transition-bounce">
                  <Shield className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Medical-Grade Accuracy</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Advanced sensors provide clinical-level imaging for reliable skin analysis at home.
                </p>
              </div>
            </Card>
            
            <Card className="p-8 hover-lift border-2 border-transparent hover:border-secondary/20 relative overflow-hidden group">
              <div className="absolute inset-0 gradient-hero opacity-0 group-hover:opacity-100 transition-smooth" />
              <div className="relative z-10">
                <div className="w-16 h-16 rounded-2xl gradient-accent flex items-center justify-center mb-6 shadow-colored group-hover:scale-110 transition-bounce">
                  <Sparkles className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Intelligent Insights</h3>
                <p className="text-muted-foreground leading-relaxed">
                  App-based analysis helps you understand what you're seeing and what it might mean.
                </p>
              </div>
            </Card>
            
            <Card className="p-8 hover-lift border-2 border-transparent hover:border-green-accent/20 relative overflow-hidden group">
              <div className="absolute inset-0 gradient-hero opacity-0 group-hover:opacity-100 transition-smooth" />
              <div className="relative z-10">
                <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-green-accent to-green-accent/80 flex items-center justify-center mb-6 shadow-colored group-hover:scale-110 transition-bounce">
                  <Users className="w-8 h-8 text-white" />
                </div>
                <h3 className="text-xl font-semibold mb-3">Expert Access</h3>
                <p className="text-muted-foreground leading-relaxed">
                  Connect with dermatologists and use public kiosks at hospitals and clinics.
                </p>
              </div>
            </Card>
          </div>
        </div>
      </section>

      {/* How It Works */}
      <section className="py-20">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12 items-center">
            <div>
              <img 
                src={deviceInUse} 
                alt="Using NIVARA Device" 
                className="w-full rounded-2xl shadow-medium"
              />
            </div>
            
            <div className="space-y-8">
              <h2 className="text-3xl md:text-4xl font-bold">
                Simple, Powerful, Reliable
              </h2>
              
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="text-primary font-semibold">1</span>
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Link Your Device</h3>
                    <p className="text-muted-foreground">
                      Enter your unique device ID to activate and connect to your account.
                    </p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="text-primary font-semibold">2</span>
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Scan Your Skin</h3>
                    <p className="text-muted-foreground">
                      Use the device to capture high-quality images of areas of concern.
                    </p>
                  </div>
                </div>
                
                <div className="flex gap-4">
                  <div className="flex-shrink-0">
                    <div className="w-8 h-8 rounded-full bg-primary/10 flex items-center justify-center">
                      <span className="text-primary font-semibold">3</span>
                    </div>
                  </div>
                  <div>
                    <h3 className="font-semibold mb-1">Get Insights</h3>
                    <p className="text-muted-foreground">
                      Review results, track changes over time, and consult with experts when needed.
                    </p>
                  </div>
                </div>
              </div>
              
              <Link to="/signup">
                <Button size="lg">
                  Create Account
                  <ArrowRight className="ml-2" />
                </Button>
              </Link>
            </div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="py-20 bg-muted/30">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">
              Trusted by Thousands
            </h2>
            <p className="text-muted-foreground">
              Real experiences from people taking control of their skin health.
            </p>
          </div>
          
          <div className="grid md:grid-cols-3 gap-8">
            {[
              {
                name: "Sarah M.",
                role: "Regular User",
                content: "NIVARA helped me track my skin changes and know when to see a dermatologist. It's like having peace of mind in my pocket.",
              },
              {
                name: "Dr. Patel",
                role: "Dermatologist",
                content: "The image quality is impressive for a consumer device. My patients come in better prepared for consultations.",
              },
              {
                name: "James K.",
                role: "Health Enthusiast",
                content: "Being able to monitor my skin regularly has been game-changing. The app makes it easy to understand what I'm looking at.",
              },
            ].map((testimonial, index) => (
              <Card key={index} className="p-8 hover-lift border-2 border-transparent hover:border-primary/10 relative overflow-hidden group">
                <div className="absolute inset-0 gradient-hero opacity-0 group-hover:opacity-50 transition-smooth" />
                <div className="relative z-10">
                  <div className="flex items-center gap-1 mb-6">
                    {[...Array(5)].map((_, i) => (
                      <CheckCircle key={i} className="w-5 h-5 text-primary fill-primary" />
                    ))}
                  </div>
                  <p className="text-muted-foreground mb-6 leading-relaxed text-lg italic">"{testimonial.content}"</p>
                  <div className="pt-4 border-t border-border">
                    <p className="font-semibold text-lg">{testimonial.name}</p>
                    <p className="text-sm text-muted-foreground">{testimonial.role}</p>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Section */}
      <section className="py-20 relative overflow-hidden">
        <div className="absolute inset-0 gradient-hero opacity-30" />
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <Card className="p-12 md:p-16 text-center gradient-card border-2 border-primary/10 shadow-large relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/5 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-64 h-64 bg-secondary/5 rounded-full blur-3xl" />
            <div className="relative z-10">
              <h2 className="text-3xl md:text-5xl font-bold mb-6 bg-gradient-to-r from-foreground to-foreground/70 bg-clip-text text-transparent">
                Ready to Get Started?
              </h2>
              <p className="text-lg text-muted-foreground mb-10 max-w-2xl mx-auto leading-relaxed">
                Join thousands of people taking a proactive approach to their skin health with NIVARA.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/signup">
                  <Button size="lg" className="gradient-primary text-white shadow-colored hover:shadow-glow hover-lift px-8 py-6 text-lg">
                    Get Started
                    <ArrowRight className="ml-2" />
                  </Button>
                </Link>
                <Link to="/features">
                  <Button size="lg" variant="outline" className="border-2 hover-lift px-8 py-6 text-lg">
                    Learn More
                  </Button>
                </Link>
              </div>
            </div>
          </Card>
        </div>
      </section>

      <Footer />
    </div>
  );
};

export default Landing;
