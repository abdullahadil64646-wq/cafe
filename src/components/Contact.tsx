import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import { MapPin, Phone, Mail, Clock } from "lucide-react";

const Contact = () => {
  return (
    <section id="contact" className="py-20 bg-coffee-dark text-cream">
      <div className="container">
        <div className="text-center mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-4">Visit Our Café</h2>
          <p className="text-xl text-cream/80 max-w-2xl mx-auto">
            Experience our coffee in person at our flagship location
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-16 items-start">
          <div className="space-y-8">
            <Card className="bg-coffee-medium/20 border-coffee-light/20">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-warm-accent/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <MapPin className="h-6 w-6 text-warm-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-cream mb-2">Location</h3>
                    <p className="text-cream/80">
                      123 Coffee Street<br />
                      Downtown District<br />
                      City, State 12345
                    </p>
                  </div>
                </div>
              </CardContent>
            </Card>

            <Card className="bg-coffee-medium/20 border-coffee-light/20">
              <CardContent className="p-6">
                <div className="flex items-start gap-4">
                  <div className="w-12 h-12 bg-warm-accent/20 rounded-full flex items-center justify-center flex-shrink-0">
                    <Clock className="h-6 w-6 text-warm-accent" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-cream mb-2">Hours</h3>
                    <div className="text-cream/80 space-y-1">
                      <p>Monday - Friday: 6:00 AM - 8:00 PM</p>
                      <p>Saturday: 7:00 AM - 9:00 PM</p>
                      <p>Sunday: 8:00 AM - 6:00 PM</p>
                    </div>
                  </div>
                </div>
              </CardContent>
            </Card>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <Card className="bg-coffee-medium/20 border-coffee-light/20">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3">
                    <Phone className="h-5 w-5 text-warm-accent" />
                    <div>
                      <p className="font-semibold text-cream">Phone</p>
                      <p className="text-cream/80">(555) 123-4567</p>
                    </div>
                  </div>
                </CardContent>
              </Card>

              <Card className="bg-coffee-medium/20 border-coffee-light/20">
                <CardContent className="p-6">
                  <div className="flex items-center gap-3">
                    <Mail className="h-5 w-5 text-warm-accent" />
                    <div>
                      <p className="font-semibold text-cream">Email</p>
                      <p className="text-cream/80">hello@cafecraft.com</p>
                    </div>
                  </div>
                </CardContent>
              </Card>
            </div>
          </div>

          <div className="bg-coffee-medium/20 rounded-lg p-8 border border-coffee-light/20">
            <h3 className="text-2xl font-bold text-cream mb-6">Get in Touch</h3>
            <form className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-cream mb-2">Name</label>
                <input
                  type="text"
                  className="w-full px-4 py-3 rounded-lg bg-background/10 border border-coffee-light/30 text-cream placeholder-cream/50 focus:outline-none focus:ring-2 focus:ring-warm-accent"
                  placeholder="Your name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-cream mb-2">Email</label>
                <input
                  type="email"
                  className="w-full px-4 py-3 rounded-lg bg-background/10 border border-coffee-light/30 text-cream placeholder-cream/50 focus:outline-none focus:ring-2 focus:ring-warm-accent"
                  placeholder="your@email.com"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-cream mb-2">Message</label>
                <textarea
                  rows={4}
                  className="w-full px-4 py-3 rounded-lg bg-background/10 border border-coffee-light/30 text-cream placeholder-cream/50 focus:outline-none focus:ring-2 focus:ring-warm-accent resize-none"
                  placeholder="Tell us about your coffee needs..."
                />
              </div>
              <Button variant="warm" size="lg" className="w-full">
                Send Message
              </Button>
            </form>
          </div>
        </div>
      </div>
    </section>
  );
};

export default Contact;
