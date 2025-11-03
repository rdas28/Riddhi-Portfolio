import { ArrowDown } from "lucide-react";
import { Card } from "@/components/ui/card";

export default function Hero() {
  const scrollToAbout = () => {
    document.getElementById('about')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <section className="relative flex items-center justify-center min-h-screen bg-transparent text-white depth-container overflow-hidden">
      
      <div className="max-w-6xl mx-auto px-8 text-center relative z-10 transform-gpu">
        <div className="animate-float">
          <h1 className="text-7xl md:text-8xl font-bold tracking-tight mb-6 text-3d">
            RIDDHI DAS
          </h1>
          <p className="text-xl md:text-2xl text-white/70 mb-8">
            Computer Science Graduate
          </p>
        </div>
        
        <Card className="inline-block bg-white/5 border-white/20 backdrop-blur-sm p-8 shadow-3d-lg card-3d glow-border">
          <p className="text-lg md:text-xl text-white/90 max-w-2xl">
            Master's student passionate about automating data analysis, building ML models, and translating insights into business impact
          </p>
        </Card>
      </div>
      
      <button
        onClick={scrollToAbout}
        className="absolute bottom-12 left-1/2 -translate-x-1/2 animate-bounce z-20"
        aria-label="Scroll to about"
        data-testid="button-scroll-down"
      >
        <ArrowDown className="w-6 h-6 text-white/40" />
      </button>
    </section>
  );
}