import { Clock, DollarSign, Gift } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const PricingHours = () => {
  return (
    <section className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="max-w-5xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Pricing & Hours
            </h2>
          </div>

          <div className="grid md:grid-cols-2 gap-8 mb-12">
            {/* Pricing Card */}
            <Card className="border-border shadow-medium">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <DollarSign className="w-8 h-8 text-accent" />
                  <h3 className="text-2xl font-bold text-foreground">Pricing</h3>
                </div>
                <div className="space-y-4">
                  <div className="flex justify-between items-baseline pb-4 border-b border-border">
                    <span className="text-foreground font-medium">Day Pass</span>
                    <span className="text-2xl font-bold text-foreground">$50</span>
                  </div>
                  <div className="flex justify-between items-baseline pb-4 border-b border-border">
                    <span className="text-foreground font-medium">Platza Treatment</span>
                    <span className="text-2xl font-bold text-foreground">$65</span>
                  </div>
                  <div className="flex justify-between items-baseline pb-4 border-b border-border">
                    <span className="text-foreground font-medium">Private Rental</span>
                    <span className="text-lg font-bold text-foreground">Call for rates</span>
                  </div>
                  <p className="text-sm text-muted-foreground pt-2">
                    * Towels, robes, and slippers included with all passes
                  </p>
                </div>
              </CardContent>
            </Card>

            {/* Hours Card */}
            <Card className="border-border shadow-medium">
              <CardContent className="p-8">
                <div className="flex items-center gap-3 mb-6">
                  <Clock className="w-8 h-8 text-accent" />
                  <h3 className="text-2xl font-bold text-foreground">Hours</h3>
                </div>
                <div className="space-y-3">
                  <div className="flex justify-between py-3 border-b border-border">
                    <span className="text-foreground font-medium">Monday - Friday</span>
                    <span className="text-foreground">11AM - 11PM</span>
                  </div>
                  <div className="flex justify-between py-3 border-b border-border">
                    <span className="text-foreground font-medium">Saturday</span>
                    <span className="text-foreground">9AM - 12AM</span>
                  </div>
                  <div className="flex justify-between py-3 border-b border-border">
                    <span className="text-foreground font-medium">Sunday</span>
                    <span className="text-foreground">9AM - 11PM</span>
                  </div>
                  <p className="text-sm text-muted-foreground pt-4">
                    Last entry 2 hours before closing
                  </p>
                </div>
              </CardContent>
            </Card>
          </div>

          {/* Gift Cards */}
          <Card className="border-accent/30 shadow-medium bg-gradient-to-br from-accent/5 to-accent/10">
            <CardContent className="p-8 text-center">
              <Gift className="w-12 h-12 mx-auto mb-4 text-accent" />
              <h3 className="text-2xl font-bold text-foreground mb-3">
                Gift Cards Available
              </h3>
              <p className="text-lg text-muted-foreground mb-6">
                Give the gift of wellness and relaxation. Gift cards can be purchased 
                by calling us or visiting in person.
              </p>
              <p className="text-foreground font-semibold">
                Perfect for birthdays, holidays, or any special occasion!
              </p>
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
};

export default PricingHours;
