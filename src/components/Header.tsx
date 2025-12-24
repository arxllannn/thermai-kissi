import { Phone, Instagram, Facebook } from "lucide-react";
import { Button } from "@/components/ui/button";
import Logo from "../assets/logo.png";

const Header = () => {
  return (
    <header className="fixed top-0 left-0 right-0 z-50 bg-background/95 backdrop-blur-sm border-b border-border shadow-soft">
      <div className="container mx-auto px-4 py-4">
        <div className="flex items-center justify-between">
          {/* Logo */}
          <div className="flex items-center gap-3">
            <div>
              <img src={Logo} alt="Thermai Kissi Logo" className="w-12 h-12 object-contain" />
            </div>
            <div className="flex flex-col">
              <h1 className="font-bold text-lg leading-tight text-foreground">Thermai Kissi</h1>
              <p className="text-xs text-muted-foreground">European Bathhouse</p>
            </div>
          </div>

          {/* Desktop Navigation */}
          <nav className="hidden md:flex items-center gap-6">
            <a href="#services" className="text-sm font-medium text-foreground hover:text-accent transition-colors">
              Services
            </a>
            <a href="#guide" className="text-sm font-medium text-foreground hover:text-accent transition-colors">
              Thermai Kissi
            </a>
            <a href="#story" className="text-sm font-medium text-foreground hover:text-accent transition-colors">
              Our Story
            </a>
            <a href="#events" className="text-sm font-medium text-foreground hover:text-accent transition-colors">
              Private Events
            </a>
            <a href="#contact" className="text-sm font-medium text-foreground hover:text-accent transition-colors">
              Location
            </a>
          </nav>

          {/* CTA & Social */}
          <div className="flex items-center gap-3">
            <div className="hidden sm:flex items-center gap-2">
              <a 
                href="https://instagram.com/brooklynbanya" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-accent transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a 
                href="https://facebook.com/brooklynbanya" 
                target="_blank" 
                rel="noopener noreferrer"
                className="text-muted-foreground hover:text-accent transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
            </div>
            <Button asChild className="bg-gradient-hero hover:opacity-90 transition-opacity">
              <a href="tel:2122033424" className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <span className="hidden sm:inline">Call Now</span>
                <span className="sm:hidden">Call</span>
              </a>
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
