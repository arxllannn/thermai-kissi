import { Users, Phone } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";

const eventTypes = [
  "Birthday Parties",
  "Bachelor/Bachelorette Parties",
  "Corporate Team Building",
  "Wellness Retreats",
  "Family Gatherings",
  "Celebration Events"
];

const PrivateEvents = () => {
  return (
    <section id="events" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <Users className="w-16 h-16 mx-auto mb-4 text-accent" />
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Private Events & Rentals
            </h2>
            <p className="text-lg text-muted-foreground max-w-2xl mx-auto">
              Make your next celebration unforgettable with an exclusive banya experience. 
              Perfect for groups looking for something truly unique.
            </p>
          </div>

          <Card className="border-border shadow-medium mb-12">
            <CardContent className="p-8 md:p-12">
              <h3 className="text-2xl font-bold text-foreground mb-6">
                Perfect For:
              </h3>
              <div className="grid sm:grid-cols-2 gap-4 mb-8">
                {eventTypes.map((type, index) => (
                  <div 
                    key={index}
                    className="flex items-center gap-3 p-4 bg-secondary/50 rounded-lg"
                  >
                    <div className="w-2 h-2 rounded-full bg-accent" />
                    <span className="text-foreground font-medium">{type}</span>
                  </div>
                ))}
              </div>

              <div className="bg-accent/5 p-6 rounded-lg border border-accent/20 mb-8">
                <h4 className="text-xl font-semibold text-foreground mb-3">
                  What's Included:
                </h4>
                <ul className="space-y-2 text-muted-foreground">
                  <li>• Exclusive access to the entire facility</li>
                  <li>• Traditional banya experience with steam rooms</li>
                  <li>• Cold plunge pools</li>
                  <li>• Lounge area for your group</li>
                  <li>• Complimentary towels, robes, and slippers</li>
                  <li>• Option to add platza treatments</li>
                </ul>
              </div>

              <div className="text-center">
                <p className="text-lg text-foreground mb-6">
                  Interested in hosting your event at Thermai Kissi?
                </p>
                <Button 
                  asChild 
                  size="lg"
                  className="bg-gradient-hero hover:opacity-90 transition-opacity text-lg px-8"
                >
                  <a href="tel:2122033424" className="flex items-center gap-3">
                    <Phone className="w-5 h-5" />
                    Call to Book: (212) 203-3424
                  </a>
                </Button>
              </div>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default PrivateEvents;
