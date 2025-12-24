import { Phone, Mail, Instagram, Facebook } from "lucide-react";
import Logo from "../assets/logo-2.png";

const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="bg-primary text-primary-foreground py-12">
      <div className="container mx-auto px-4">
        <div className="grid md:grid-cols-4 gap-8 mb-8">
          {/* Brand */}
          <div className="md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <div className="w-12 h-12 rounded-full bg-primary-foreground/10 flex items-center justify-center text-primary-foreground font-bold text-lg border-2 border-primary-foreground/20">
                <img src={Logo} alt="Thermai Kissi Logo" className="w-8 h-8 object-contain" />
              </div>
              <div>
                <h3 className="font-bold text-xl">Thermai Kissi</h3>
                <p className="text-sm opacity-80">European Bathhouse</p>
              </div>
            </div>
            <p className="opacity-90 mb-4 max-w-sm">
              Experience authentic European wellness in the heart of Brooklyn. 
              Traditional bathhouse rituals for modern New York.
            </p>
            <div className="flex gap-4">
              <a 
                href="https://instagram.com/brooklynbanya" 
                target="_blank" 
                rel="noopener noreferrer"
                className="hover:opacity-70 transition-opacity"
                aria-label="Instagram"
              >
                <Instagram className="w-6 h-6" />
              </a>
              <a 
                href="https://facebook.com/brooklynbanya" 
                target="_blank" 
                rel="noopener noreferrer"
                className="hover:opacity-70 transition-opacity"
                aria-label="Facebook"
              >
                <Facebook className="w-6 h-6" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Quick Links</h4>
            <ul className="space-y-2">
              <li>
                <a href="#services" className="opacity-80 hover:opacity-100 transition-opacity">
                  Services
                </a>
              </li>
              <li>
                <a href="#guide" className="opacity-80 hover:opacity-100 transition-opacity">
                  Thermai Kissi
                </a>
              </li>
              <li>
                <a href="#story" className="opacity-80 hover:opacity-100 transition-opacity">
                  Our Story
                </a>
              </li>
              <li>
                <a href="#events" className="opacity-80 hover:opacity-100 transition-opacity">
                  Private Events
                </a>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="font-semibold text-lg mb-4">Contact</h4>
            <ul className="space-y-3">
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4" />
                <a href="tel:2122033424" className="opacity-80 hover:opacity-100 transition-opacity">
                  (212) 203-3424
                </a>
              </li>
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4" />
                <a href="mailto:info@thermaikissi.com" className="opacity-80 hover:opacity-100 transition-opacity">
                  info@thermaikissi.com
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-primary-foreground/20 text-center">
          <p className="opacity-80 text-sm">
            © {currentYear} Thermai Kissi Bathhouse. All rights reserved.
          </p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
