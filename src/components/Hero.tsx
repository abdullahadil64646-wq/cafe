import { Button } from "@/components/ui/button";
import heroImage from "@/assets/hero-coffee.jpg";

const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden">
      <div 
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{ backgroundImage: `url(${heroImage})` }}
      />
      <div className="absolute inset-0 bg-gradient-to-r from-coffee-dark/80 to-coffee-medium/60" />
      
      <div className="relative z-10 container text-center text-cream">
        <h1 className="text-5xl md:text-7xl font-bold mb-6 tracking-tight">
          Artisan Coffee
          <br />
          <span className="text-warm-accent">Crafted Daily</span>
        </h1>
        <p className="text-xl md:text-2xl mb-8 max-w-2xl mx-auto leading-relaxed">
          From bean to cup, experience the perfect blend of tradition and innovation in every sip.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button variant="hero" size="lg" className="text-lg px-8 py-3">
            Explore Our Beans
          </Button>
          <Button variant="outline" size="lg" className="text-lg px-8 py-3 border-cream text-cream hover:bg-cream hover:text-coffee-dark">
            Visit Our Café
          </Button>
        </div>
      </div>
    </section>
  );
};

export default Hero;
