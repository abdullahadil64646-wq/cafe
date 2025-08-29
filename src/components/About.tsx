import { Coffee, Heart, Leaf } from "lucide-react";

const About = () => {
  return (
    <section id="about" className="py-20">
      <div className="container">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <div>
            <h2 className="text-4xl md:text-5xl font-bold text-coffee-dark mb-6">
              Our Story
            </h2>
            <p className="text-lg text-muted-foreground mb-6 leading-relaxed">
              Founded in 2020, CaféCraft began as a passion project to bring the finest artisan coffee 
              experience to coffee lovers everywhere. We work directly with farmers to source the 
              highest quality beans while ensuring fair trade practices.
            </p>
            <p className="text-lg text-muted-foreground mb-8 leading-relaxed">
              Every cup tells a story of dedication, craftsmanship, and the pursuit of the perfect brew. 
              From our small roastery to your home, we're committed to delivering exceptional coffee 
              that connects communities and celebrates the art of coffee making.
            </p>
            
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-8">
              <div className="text-center">
                <div className="w-16 h-16 bg-warm-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Coffee className="h-8 w-8 text-warm-accent" />
                </div>
                <h3 className="font-semibold text-coffee-dark mb-2">Premium Quality</h3>
                <p className="text-sm text-muted-foreground">Hand-selected beans from the world's finest coffee regions</p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-warm-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Heart className="h-8 w-8 text-warm-accent" />
                </div>
                <h3 className="font-semibold text-coffee-dark mb-2">Made with Love</h3>
                <p className="text-sm text-muted-foreground">Every batch roasted with care and attention to detail</p>
              </div>
              
              <div className="text-center">
                <div className="w-16 h-16 bg-warm-accent/20 rounded-full flex items-center justify-center mx-auto mb-4">
                  <Leaf className="h-8 w-8 text-warm-accent" />
                </div>
                <h3 className="font-semibold text-coffee-dark mb-2">Sustainable</h3>
                <p className="text-sm text-muted-foreground">Committed to environmental responsibility and fair trade</p>
              </div>
            </div>
          </div>
          
          <div className="relative">
            <img
              src="https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600&h=800&fit=crop"
              alt="Coffee shop interior"
              className="rounded-lg shadow-warm w-full"
            />
            <div className="absolute -bottom-6 -left-6 w-32 h-32 bg-warm-accent/20 rounded-full blur-3xl"></div>
            <div className="absolute -top-6 -right-6 w-40 h-40 bg-coffee-light/20 rounded-full blur-3xl"></div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
