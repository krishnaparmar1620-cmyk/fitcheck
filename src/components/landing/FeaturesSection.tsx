import { Palette, Layers, Sparkles, Save, Share2, Wand2 } from "lucide-react";

const features = [
  {
    icon: Palette,
    title: "Mix & Match",
    description: "Combine tops, bottoms, shoes, and accessories to create unique looks.",
    color: "from-primary to-primary/50",
  },
  {
    icon: Layers,
    title: "Layer Control",
    description: "Arrange items front to back with intuitive drag-and-drop layering.",
    color: "from-sage to-sage/50",
  },
  {
    icon: Sparkles,
    title: "AI Suggestions",
    description: "Get personalized outfit recommendations based on your style.",
    color: "from-accent to-accent/50",
  },
  {
    icon: Save,
    title: "Save Outfits",
    description: "Build your digital closet and save your favorite combinations.",
    color: "from-blush to-blush/50",
  },
  {
    icon: Share2,
    title: "Share Looks",
    description: "Share your creations with friends or on social media.",
    color: "from-lavender to-lavender/50",
  },
  {
    icon: Wand2,
    title: "Virtual Try-On",
    description: "Coming soon: See how outfits look on your avatar.",
    color: "from-primary to-accent",
  },
];

export const FeaturesSection = () => {
  return (
    <section className="py-24 bg-background">
      <div className="container mx-auto px-4">
        <div className="text-center max-w-2xl mx-auto mb-16">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            Everything you need to
            <span className="text-gradient"> slay </span>
            your style
          </h2>
          <p className="text-lg text-muted-foreground">
            Our outfit builder gives you all the tools to experiment, create, and perfect your look.
          </p>
        </div>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {features.map((feature, index) => (
            <div
              key={feature.title}
              className="group glass-card rounded-3xl p-8 hover-lift cursor-pointer"
              style={{ animationDelay: `${index * 0.1}s` }}
            >
              <div
                className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${feature.color} flex items-center justify-center mb-6 transition-transform group-hover:scale-110`}
              >
                <feature.icon className="w-7 h-7 text-primary-foreground" />
              </div>
              <h3 className="text-xl font-semibold mb-3 text-foreground">{feature.title}</h3>
              <p className="text-muted-foreground">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
};
