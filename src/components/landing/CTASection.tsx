import { Link } from "react-router-dom";
import { Button } from "@/components/ui/button";
import { ArrowRight, Sparkles } from "lucide-react";

export const CTASection = () => {
  return (
    <section className="py-24 relative overflow-hidden">
      <div className="absolute inset-0 gradient-hero opacity-50" />
      
      {/* Decorative blobs */}
      <div className="absolute top-10 left-10 w-64 h-64 bg-primary/20 rounded-full blur-3xl" />
      <div className="absolute bottom-10 right-10 w-64 h-64 bg-accent/20 rounded-full blur-3xl" />

      <div className="container mx-auto px-4 relative z-10">
        <div className="glass-card rounded-3xl p-12 md:p-16 text-center max-w-4xl mx-auto">
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-primary/10 mb-8">
            <Sparkles className="w-4 h-4 text-primary" />
            <span className="text-sm font-medium text-primary">Ready to express yourself?</span>
          </div>

          <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold mb-6">
            Start building your
            <span className="text-gradient block mt-2">signature style</span>
          </h2>

          <p className="text-lg text-muted-foreground max-w-2xl mx-auto mb-10">
            Join thousands of fashion enthusiasts creating fire outfits every day. 
            No design skills needed – just your creativity.
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/builder">
              <Button variant="hero" size="xl">
                Create Your First Outfit
                <ArrowRight className="w-5 h-5" />
              </Button>
            </Link>
            <Link to="/trending">
              <Button variant="outline" size="xl">
                Browse Trending Looks
              </Button>
            </Link>
          </div>

          <p className="text-sm text-muted-foreground mt-8">
            Free to use • No sign-up required • Mobile friendly
          </p>
        </div>
      </div>
    </section>
  );
};
