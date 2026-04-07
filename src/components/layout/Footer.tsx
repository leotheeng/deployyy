import { Heart, Twitter, Facebook, Instagram, Mail, Phone, MapPin } from "lucide-react";
import { Link } from "react-router-dom";

const Footer = () => {
  return (
    <footer className="border-t border-border py-16 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-10 mb-12">
          {/* Logo and Brand */}
          <div className="space-y-4">
            <Link to="/" className="flex items-center gap-2 group">
              <Heart className="w-6 h-6 text-primary transition-transform duration-300 group-hover:scale-110" />
              <span className="font-heading font-bold text-xl tracking-tight">
                Hope<span className="text-primary">Connect</span>
              </span>
            </Link>
            <p className="text-sm text-muted-foreground leading-relaxed max-w-xs">
              Empowering people to make a difference. Join our global community of kindness 
              and help us change the world, one post at a time.
            </p>
            <div className="flex gap-4 pt-2">
              <a href="#" className="p-2 bg-background rounded-full hover:bg-primary hover:text-white transition-all text-muted-foreground">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 bg-background rounded-full hover:bg-primary hover:text-white transition-all text-muted-foreground">
                <Facebook className="w-4 h-4" />
              </a>
              <a href="#" className="p-2 bg-background rounded-full hover:bg-primary hover:text-white transition-all text-muted-foreground">
                <Instagram className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Explore</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/" className="hover:text-primary transition-colors">Home</Link></li>
              <li><Link to="/posts" className="hover:text-primary transition-colors">Help Feed</Link></li>
              <li><Link to="/analytics" className="hover:text-primary transition-colors">Global Impact</Link></li>
              <li><Link to="/about" className="hover:text-primary transition-colors">Our Mission</Link></li>
              <li><Link to="/faq" className="hover:text-primary transition-colors">FAQs</Link></li>
            </ul>
          </div>

          {/* Support */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Support</h4>
            <ul className="space-y-2 text-sm text-muted-foreground">
              <li><Link to="/contact" className="hover:text-primary transition-colors">Contact Us</Link></li>
              <li><a href="#" className="hover:text-primary transition-colors">Privacy Policy</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Terms of Service</a></li>
              <li><a href="#" className="hover:text-primary transition-colors">Financial Transparency</a></li>
            </ul>
          </div>

          {/* Contact */}
          <div className="space-y-4">
            <h4 className="font-semibold text-foreground">Get In Touch</h4>
            <ul className="space-y-3 text-sm text-muted-foreground">
              <li className="flex items-center gap-2">
                <Mail className="w-4 h-4 text-primary" />
                <span>support@hopeconnect.org</span>
              </li>
              <li className="flex items-center gap-2">
                <Phone className="w-4 h-4 text-primary" />
                <span>+1 (555) 123-4567</span>
              </li>
              <li className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-primary" />
                <span>123 Kindness Way, GA 30303</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="pt-8 border-t border-border flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-muted-foreground italic">© 2026 HopeConnect. Making kindness accessible.</p>
          <div className="flex gap-4">
             <div className="flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary/10 border border-primary/20">
               <div className="w-1.5 h-1.5 rounded-full bg-green-500 animate-pulse" />
               <span className="text-[10px] font-bold text-primary uppercase tracking-wider">Live & Active</span>
             </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
