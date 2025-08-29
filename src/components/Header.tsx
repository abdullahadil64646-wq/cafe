import { Button } from "@/components/ui/button";
import { Coffee, Menu, ShoppingCart } from "lucide-react";
import { AuthButton } from './AuthButton'


const Header = () => {
  return (
    <header className="sticky top-0 z-50 w-full border-b border-border bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
      <div className="container flex h-16 items-center justify-between">
        <div className="flex items-center gap-2">
          <Coffee className="h-8 w-8 text-coffee-medium" />
          <span className="text-xl font-bold text-coffee-dark">CaféCraft</span>
        </div>
        
        <nav className="hidden md:flex items-center gap-8">
          <a href="#home" className="text-foreground hover:text-coffee-medium transition-colors">
            Home
          </a>
          <a href="#products" className="text-foreground hover:text-coffee-medium transition-colors">
            Products
          </a>
          <a href="#about" className="text-foreground hover:text-coffee-medium transition-colors">
            About
          </a>
          <a href="#contact" className="text-foreground hover:text-coffee-medium transition-colors">
            Contact
          </a>
        </nav>

        <div className="flex items-center gap-4">
          <Button variant="ghost" size="icon">
            <ShoppingCart className="h-5 w-5" />
          </Button>
          <Button variant="warm">Shop Now</Button>
          <Button variant="ghost" size="icon" className="md:hidden">
            <Menu className="h-5 w-5" />
          </Button>
        </div>
      </div>
      <AuthButton />
    </header>
  );
};

export default Header;
