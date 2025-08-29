import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { Star } from "lucide-react";

const products = [
  {
    id: 1,
    name: "Ethiopian Yirgacheffe",
    price: "$24.99",
    description: "Floral and citrusy with bright acidity",
    rating: 4.9,
    image: "https://images.unsplash.com/photo-1559056199-641a0ac8b55e?w=400&h=400&fit=crop",
  },
  {
    id: 2,
    name: "Colombian Supremo",
    price: "$22.99",
    description: "Rich and full-bodied with chocolate notes",
    rating: 4.8,
    image: "https://images.unsplash.com/photo-1587080266227-677cc2e50c9f?w=400&h=400&fit=crop",
  },
  {
    id: 3,
    name: "House Blend",
    price: "$19.99",
    description: "Our signature balanced blend",
    rating: 4.7,
    image: "https://images.unsplash.com/photo-1512568400610-62da28bc8a13?w=400&h=400&fit=crop",
  },
];

const FeaturedProducts = () => {
  return (
    <section id="products" className="py-20 bg-muted/30">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-coffee-dark mb-4">
            Our Featured Blends
          </h2>
          <p className="text-xl text-muted-foreground max-w-2xl mx-auto">
            Discover our carefully curated selection of premium coffee beans from around the world
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {products.map((product) => (
            <Card key={product.id} className="group hover:shadow-warm transition-all duration-300 transform hover:scale-105">
              <CardContent className="p-0">
                <div className="aspect-square overflow-hidden rounded-t-lg">
                  <img
                    src={product.image}
                    alt={product.name}
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-300"
                  />
                </div>
                <div className="p-6">
                  <div className="flex items-center gap-2 mb-2">
                    <div className="flex items-center">
                      <Star className="h-4 w-4 fill-warm-accent text-warm-accent" />
                      <span className="text-sm text-muted-foreground ml-1">{product.rating}</span>
                    </div>
                  </div>
                  <h3 className="text-xl font-semibold text-coffee-dark mb-2">{product.name}</h3>
                  <p className="text-muted-foreground mb-4">{product.description}</p>
                  <div className="flex items-center justify-between">
                    <span className="text-2xl font-bold text-coffee-medium">{product.price}</span>
                    <Button variant="warm" size="sm">
                      Add to Cart
                    </Button>
                  </div>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>

        <div className="text-center mt-12">
          <Button variant="hero" size="lg">
            View All Products
          </Button>
        </div>
      </div>
    </section>
  );
};

export default FeaturedProducts;
