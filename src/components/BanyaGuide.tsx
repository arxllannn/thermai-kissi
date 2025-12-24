import { CheckCircle2 } from "lucide-react";

const guideSteps = [
  {
    title: "Arrive & Check In",
    description: "Come 15 minutes early. We'll provide you with towels, slippers, and a robe."
  },
  {
    title: "Shower First",
    description: "Start with a warm shower to prepare your body for the heat."
  },
  {
    title: "Enter the Banya",
    description: "Spend 10-15 minutes in the steam room. Listen to your body."
  },
  {
    title: "Cool Down",
    description: "Take a cold plunge or shower to close your pores and invigorate circulation."
  },
  {
    title: "Rest & Hydrate",
    description: "Relax in our lounge area. Drink plenty of water or tea."
  },
  {
    title: "Repeat the Cycle",
    description: "Go through the hot-cold cycle 2-3 times for maximum benefits."
  }
];

const BanyaGuide = () => {
  return (
    <section id="guide" className="py-20 bg-secondary/30">
      <div className="container mx-auto px-4">
        <div className="max-w-4xl mx-auto">
          <div className="text-center mb-16">
            <h2 className="text-4xl md:text-5xl font-bold text-foreground mb-4">
              Thermai Kissi for First-Timers
            </h2>
            <p className="text-lg text-muted-foreground">
              New to the banya experience? Here's what to expect
            </p>
          </div>

          <div className="grid md:grid-cols-2 gap-6">
            {guideSteps.map((step, index) => (
              <div 
                key={index} 
                className="flex gap-4 p-6 bg-card rounded-lg border border-border shadow-soft hover:shadow-medium transition-shadow"
              >
                <div className="flex-shrink-0">
                  <div className="w-10 h-10 rounded-full bg-accent/10 flex items-center justify-center">
                    <CheckCircle2 className="w-6 h-6 text-accent" />
                  </div>
                </div>
                <div>
                  <h3 className="text-xl font-semibold text-foreground mb-2">
                    {step.title}
                  </h3>
                  <p className="text-muted-foreground">
                    {step.description}
                  </p>
                </div>
              </div>
            ))}
          </div>

          <div className="mt-12 p-6 bg-accent/5 rounded-lg border border-accent/20">
            <h3 className="text-xl font-semibold text-foreground mb-3">What to Bring</h3>
            <ul className="grid sm:grid-cols-2 gap-2 text-muted-foreground">
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0" />
                Swimsuit (required)
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0" />
                Flip-flops (optional)
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0" />
                Water bottle
              </li>
              <li className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-accent flex-shrink-0" />
                Open mind & relaxed attitude
              </li>
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default BanyaGuide;
