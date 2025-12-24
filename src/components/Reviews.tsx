import { Star } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const reviews = [
  {
    name: "Sarah M.",
    rating: 5,
    text: "An absolutely authentic experience! The staff is knowledgeable and welcoming. I left feeling completely rejuvenated.",
    date: "2 weeks ago"
  },
  {
    name: "Michael R.",
    rating: 5,
    text: "Best banya in NYC, hands down. The platza treatment was incredible. This is now my monthly ritual.",
    date: "1 month ago"
  },
  {
    name: "Elena K.",
    rating: 5,
    text: "Feels like home! As someone who grew up with banya culture, this is the real deal. Highly recommend for anyone.",
    date: "3 weeks ago"
  },
  {
    name: "James T.",
    rating: 5,
    text: "Hosted my bachelor party here. Private rental was perfect. The guys loved it. Unique experience we'll never forget!",
    date: "1 month ago"
  }
];

const Reviews = () => {
  return (
    <section className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            What Our Guests Say
          </h2>
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="flex">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-6 h-6 fill-accent text-accent" />
              ))}
            </div>
            <span className="text-lg font-semibold text-foreground">5.0 on Google</span>
          </div>
          <p className="text-lg text-muted-foreground">
            Join hundreds of satisfied guests who've discovered the magic of Thermai Kissi experience
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6 max-w-5xl mx-auto">
          {reviews.map((review, index) => (
            <Card key={index} className="border-border hover:shadow-medium transition-shadow">
              <CardContent className="p-6">
                <div className="flex items-center gap-1 mb-3">
                  {[...Array(review.rating)].map((_, i) => (
                    <Star key={i} className="w-4 h-4 fill-accent text-accent" />
                  ))}
                </div>
                <p className="text-foreground mb-4 leading-relaxed">
                  "{review.text}"
                </p>
                <div className="flex items-center justify-between text-sm">
                  <span className="font-semibold text-foreground">{review.name}</span>
                  <span className="text-muted-foreground">{review.date}</span>
                </div>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Reviews;
