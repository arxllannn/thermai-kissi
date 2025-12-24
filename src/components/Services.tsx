import { Droplets, Wind, Heart, Users } from "lucide-react";
import { Card, CardContent } from "@/components/ui/card";

const services = [
  {
    icon: Droplets,
    title: "Traditional Banya",
    description: "Experience authentic Russian steam bathing with our high-temperature sauna and cold plunge pools."
  },
  {
    icon: Wind,
    title: "Platza Treatment",
    description: "Traditional oak leaf massage treatment to improve circulation and detoxification."
  },
  {
    icon: Heart,
    title: "Wellness Sessions",
    description: "Relax and rejuvenate with our complete wellness experience including aromatherapy."
  },
  {
    icon: Users,
    title: "Private Events",
    description: "Host your private party or corporate event in our exclusive banya space."
  }
];

const Services = () => {
  return (
    <section id="services" className="py-20 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-3xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
            Our Services
          </h2>
          <p className="text-lg text-muted-foreground">
            Discover the healing power of traditional Russian bathhouse rituals
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {services.map((service, index) => (
            <Card 
              key={index} 
              className="border-border hover:shadow-medium transition-all duration-300 hover:-translate-y-1"
            >
              <CardContent className="p-6 text-center">
                <div className="w-16 h-16 mx-auto mb-4 rounded-full bg-accent/10 flex items-center justify-center">
                  <service.icon className="w-8 h-8 text-accent" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  {service.title}
                </h3>
                <p className="text-muted-foreground">
                  {service.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </div>
    </section>
  );
};

export default Services;
