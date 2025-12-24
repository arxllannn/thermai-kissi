import { Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-banya.jpg";
import Logo from "../assets/logo-2.png";

const Hero = () => {
  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
      {/* Background Image */}
      <div className="absolute inset-0 z-0">
        <div 
          className="absolute inset-0 w-full h-full bg-cover bg-center bg-no-repeat"
          style={{
            backgroundImage: `url(${heroImage})`,
          }}
        />
        
        {/* Gradient Overlays for depth and readability */}
        <div className="absolute inset-0 bg-gradient-to-b from-black/60 via-black/40 to-black/70" />
        <div className="absolute inset-0 bg-gradient-to-r from-primary/30 to-transparent" />
        
        {/* Animated Steam Effect Overlay */}
        <div 
          className="absolute inset-0 opacity-20 mix-blend-overlay animate-pulse"
          style={{
            backgroundImage: "radial-gradient(circle at 20% 50%, rgba(255,255,255,0.3) 0%, transparent 50%), radial-gradient(circle at 80% 80%, rgba(255,255,255,0.2) 0%, transparent 50%)",
            animation: "pulse 8s ease-in-out infinite"
          }}
        />
      </div>

      {/* Content */}
      <div className="relative z-10 container mx-auto px-4 py-32 text-center text-white">
        <div className="max-w-5xl mx-auto space-y-8">
          {/* Logo Badge */}
          <div className="inline-flex flex-col items-center gap-4 animate-fade-in">
            <div className="w-20 h-20 rounded-full bg-gradient-hero flex items-center justify-center text-primary-foreground font-bold text-lg shadow-xl">
              <img src={Logo} alt="Thermai Kissi Logo" className="w-24 h-24 object-contain" />
            </div>
          </div>
          
          {/* Main Heading */}
          <div className="space-y-4 animate-fade-in" style={{ animationDelay: "0.2s", animationFillMode: "both" }}>
            <h1 className="text-6xl md:text-8xl font-bold leading-tight tracking-tight">
              Thermai Kissi
            </h1>
            <p className="text-3xl md:text-5xl font-light tracking-wide opacity-95">
              European Bathhouse
            </p>
            <div className="h-1 w-32 bg-gradient-to-r from-transparent via-accent to-transparent mx-auto" />
          </div>
          
          {/* Description */}
          <p className="text-xl md:text-2xl leading-relaxed max-w-3xl mx-auto font-light opacity-95 animate-fade-in" style={{ animationDelay: "0.4s", animationFillMode: "both" }}>
            Experience traditional wellness and authentic bathhouse rituals in the heart of Brooklyn. 
            Detox, relax, and rejuvenate your body and mind.
          </p>
          
          {/* CTA Buttons */}
          <div className="flex flex-col sm:flex-row gap-4 justify-center items-center pt-6 animate-fade-in" style={{ animationDelay: "0.6s", animationFillMode: "both" }}>
            <Button 
              asChild 
              size="lg"
              className="bg-white text-primary hover:bg-white/90 text-lg px-10 py-7 shadow-2xl font-semibold hover:scale-105 transition-transform"
            >
              <a href="tel:2122033424" className="flex items-center gap-3">
                <Phone className="w-6 h-6" />
                Call (212) 203-3424
              </a>
            </Button>
            <Button 
              asChild
              size="lg"
              variant="outline"
              className="border-3 border-white/80 text-white hover:bg-white/20 backdrop-blur-sm text-lg px-10 py-7 bg-white/10 font-semibold hover:scale-105 transition-transform"
            >
              <a href="#guide">First Timer? Learn More</a>
            </Button>
          </div>

          {/* Trust Indicators */}
          <div className="flex flex-wrap justify-center items-center gap-8 pt-8 text-sm opacity-90 animate-fade-in" style={{ animationDelay: "0.8s", animationFillMode: "both" }}>
            <div className="flex items-center gap-2">
              <div className="flex">
                {[...Array(5)].map((_, i) => (
                  <svg key={i} className="w-5 h-5 text-accent fill-current" viewBox="0 0 20 20">
                    <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                  </svg>
                ))}
              </div>
              <span className="font-medium">5.0 Rating</span>
            </div>
            <div className="h-4 w-px bg-white/30" />
            <span className="font-medium">Authentic Banya Experience</span>
            <div className="h-4 w-px bg-white/30" />
            <span className="font-medium">Private Events Available</span>
          </div>
        </div>
      </div>

      {/* Bottom Wave Decoration */}
      <div className="absolute bottom-0 left-0 right-0 z-20">
        <svg viewBox="0 0 1440 120" fill="none" xmlns="http://www.w3.org/2000/svg" className="w-full">
          <path 
            d="M0,64L80,69.3C160,75,320,85,480,80C640,75,800,53,960,48C1120,43,1280,53,1360,58.7L1440,64L1440,120L1360,120C1280,120,1120,120,960,120C800,120,640,120,480,120C320,120,160,120,80,120L0,120Z" 
            fill="hsl(var(--background))"
          />
        </svg>
      </div>
    </section>
  );
};

export default Hero;
