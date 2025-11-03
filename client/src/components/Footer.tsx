import { ArrowUp } from "lucide-react";
import { Button } from "@/components/ui/button";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <footer className="py-12 bg-black text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto px-8">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <p className="text-white/60 text-sm">
            © {new Date().getFullYear()} Riddhi Das. Built with React & TypeScript
          </p>
          
          <Button
            size="icon"
            variant="ghost"
            onClick={scrollToTop}
            className="hover-elevate active-elevate-2"
            aria-label="Back to top"
            data-testid="button-back-to-top"
          >
            <ArrowUp className="w-5 h-5" />
          </Button>
        </div>
      </div>
    </footer>
  );
}