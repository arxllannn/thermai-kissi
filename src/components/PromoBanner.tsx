import { Sparkles } from "lucide-react";

const PromoBanner = () => {
  return (
    <section className="py-4 bg-accent/10 border-y border-accent/20">
      <div className="container mx-auto px-4">
        <div className="flex items-center justify-center gap-3 text-center">
          <Sparkles className="w-5 h-5 text-accent flex-shrink-0" />
          <p className="text-sm md:text-base font-semibold text-foreground">
            <span className="text-accent">November Special:</span> $40 Day Pass — Monday & Wednesday, 11AM–4PM
          </p>
          <Sparkles className="w-5 h-5 text-accent flex-shrink-0" />
        </div>
      </div>
    </section>
  );
};

export default PromoBanner;
