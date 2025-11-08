import { Link } from 'react-router-dom';
import { Mail, Phone, MapPin, Instagram, Facebook, Twitter } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';

const Footer = () => {
  return (
    <footer className="bg-card border-t border-border">
      <div className="container mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {/* Company Info */}
          <div className="space-y-4">
            <div className="flex items-center space-x-2">
              <div className="w-8 h-8 bg-gradient-gold rounded-full flex items-center justify-center">
                <span className="text-primary-foreground font-bold text-sm">L</span>
              </div>
              <span className="font-serif text-xl font-medium">LocalMarket</span>
            </div>
            <p className="text-muted-foreground text-sm leading-relaxed">
              Your trusted community marketplace for buying and selling quality used goods. 
              Connect with neighbors and discover amazing deals right in your area.
            </p>
            <div className="flex space-x-3">
              <Button variant="ghost" size="sm">
                <Instagram className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm">
                <Facebook className="h-4 w-4" />
              </Button>
              <Button variant="ghost" size="sm">
                <Twitter className="h-4 w-4" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div className="space-y-4">
            <h3 className="font-serif text-lg font-medium">Quick Links</h3>
            <div className="space-y-2">
              <Link to="/gallery" className="block text-muted-foreground hover:text-primary text-sm transition-colors">
                Browse Items
              </Link>
              <Link to="/sell" className="block text-muted-foreground hover:text-primary text-sm transition-colors">
                Start Selling
              </Link>
              <Link to="/how-it-works" className="block text-muted-foreground hover:text-primary text-sm transition-colors">
                How It Works
              </Link>
              <Link to="/safety" className="block text-muted-foreground hover:text-primary text-sm transition-colors">
                Safety Tips
              </Link>
              <Link to="/help" className="block text-muted-foreground hover:text-primary text-sm transition-colors">
                Help Center
              </Link>
            </div>
          </div>

          {/* Customer Service */}
          <div className="space-y-4">
            <h3 className="font-serif text-lg font-medium">Customer Service</h3>
            <div className="space-y-3">
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Phone className="h-4 w-4" />
                <span>+1 (555) LOCAL-01</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <Mail className="h-4 w-4" />
                <span>help@localmarket.com</span>
              </div>
              <div className="flex items-center space-x-2 text-sm text-muted-foreground">
                <MapPin className="h-4 w-4" />
                <span>Your Local Community</span>
              </div>
            </div>
          </div>

          {/* Newsletter */}
          <div className="space-y-4">
            <h3 className="font-serif text-lg font-medium">Stay Connected</h3>
            <p className="text-muted-foreground text-sm">
              Get alerts for new listings in your area and tips for successful buying and selling.
            </p>
            <div className="space-y-2">
              <Input 
                type="email" 
                placeholder="Enter your email"
                className="bg-muted/50 border-border"
              />
              <Button className="w-full" variant="gallery">
                Subscribe
              </Button>
            </div>
          </div>
        </div>

        {/* Bottom Bar */}
        <div className="mt-12 pt-8 border-t border-border">
          <div className="flex flex-col sm:flex-row justify-between items-center space-y-4 sm:space-y-0">
            <p className="text-muted-foreground text-sm">
              © 2024 LocalMarket. All rights reserved.
            </p>
            <div className="flex space-x-6 text-sm">
              <Link to="/privacy" className="text-muted-foreground hover:text-primary transition-colors">
                Privacy Policy
              </Link>
              <Link to="/terms" className="text-muted-foreground hover:text-primary transition-colors">
                Terms of Service
              </Link>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default Footer;