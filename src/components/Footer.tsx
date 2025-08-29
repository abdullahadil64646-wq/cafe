import { Coffee, Facebook, Instagram, Twitter } from "lucide-react";

const Footer = () => {
  return (
    <footer className="bg-coffee-dark text-cream py-16">
      <div className="container">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="md:col-span-2">
            <div className="flex items-center gap-2 mb-4">
              <Coffee className="h-8 w-8 text-warm-accent" />
              <span className="text-2xl font-bold">CaféCraft</span>
            </div>
            <p className="text-cream/80 mb-6 max-w-md">
              Crafting exceptional coffee experiences since 2020. From bean to cup, 
              we're passionate about bringing you the finest artisan coffee.
            </p>
            <div className="flex gap-4">
              <a href="#" className="w-10 h-10 bg-coffee-medium/30 rounded-full flex items-center justify-center hover:bg-warm-accent/30 transition-colors">
                <Facebook className="h-5 w-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-coffee-medium/30 rounded-full flex items-center justify-center hover:bg-warm-accent/30 transition-colors">
                <Instagram className="h-5 w-5" />
              </a>
              <a href="#" className="w-10 h-10 bg-coffee-medium/30 rounded-full flex items-center justify-center hover:bg-warm-accent/30 transition-colors">
                <Twitter className="h-5 w-5" />
              </a>
            </div>
          </div>

          <div>
            <h3 className="font-semibold text-cream mb-4">Quick Links</h3>
            <ul className="space-y-2 text-cream/80">
              <li><a href="#home" className="hover:text-warm-accent transition-colors">Home</a></li>
              <li><a href="#products" className="hover:text-warm-accent transition-colors">Products</a></li>
              <li><a href="#about" className="hover:text-warm-accent transition-colors">About</a></li>
              <li><a href="#contact" className="hover:text-warm-accent transition-colors">Contact</a></li>
            </ul>
          </div>

          <div>
            <h3 className="font-semibold text-cream mb-4">Support</h3>
            <ul className="space-y-2 text-cream/80">
              <li><a href="#" className="hover:text-warm-accent transition-colors">FAQ</a></li>
              <li><a href="#" className="hover:text-warm-accent transition-colors">Shipping</a></li>
              <li><a href="#" className="hover:text-warm-accent transition-colors">Returns</a></li>
              <li><a href="#" className="hover:text-warm-accent transition-colors">Privacy Policy</a></li>
            </ul>
          </div>
        </div>

        <div className="border-t border-coffee-medium/30 mt-12 pt-8 text-center text-cream/60">
          <p>&copy; 2024 CaféCraft. All rights reserved. Crafted with ❤️ for coffee lovers.</p>
        </div>
      </div>
    </footer>
  );
};

export default Footer;
