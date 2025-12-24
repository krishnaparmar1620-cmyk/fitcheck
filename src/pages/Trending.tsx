import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Heart, Sparkles, TrendingUp, Filter, ArrowRight } from "lucide-react";
import { Link } from "react-router-dom";
import { toast } from "sonner";

interface TrendingOutfit {
  id: string;
  name: string;
  creator: string;
  avatar: string;
  image: string;
  likes: number;
  tags: string[];
  isAISuggested?: boolean;
}

const trendingOutfits: TrendingOutfit[] = [
  {
    id: "1",
    name: "Clean Girl Aesthetic",
    creator: "fashionista_maya",
    avatar: "https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=100&h=100&fit=crop",
    image: "https://images.unsplash.com/photo-1485968579580-b6d095142e6e?w=400&h=500&fit=crop",
    likes: 2453,
    tags: ["minimal", "neutral", "everyday"],
  },
  {
    id: "2",
    name: "Y2K Revival",
    creator: "retro_vibes",
    avatar: "https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=100&h=100&fit=crop",
    image: "https://images.unsplash.com/photo-1509631179647-0177331693ae?w=400&h=500&fit=crop",
    likes: 1876,
    tags: ["y2k", "colorful", "party"],
    isAISuggested: true,
  },
  {
    id: "3",
    name: "Streetwear King",
    creator: "urban_style",
    avatar: "https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop",
    image: "https://images.unsplash.com/photo-1576566588028-4147f3842f27?w=400&h=500&fit=crop",
    likes: 3201,
    tags: ["streetwear", "casual", "sneakers"],
  },
  {
    id: "4",
    name: "Cozy Fall Vibes",
    creator: "autumn_aesthetic",
    avatar: "https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=100&h=100&fit=crop",
    image: "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=400&h=500&fit=crop",
    likes: 1543,
    tags: ["cozy", "fall", "layered"],
    isAISuggested: true,
  },
  {
    id: "5",
    name: "Office Slay",
    creator: "corporate_queen",
    avatar: "https://images.unsplash.com/photo-1517841905240-472988babdf9?w=100&h=100&fit=crop",
    image: "https://images.unsplash.com/photo-1515886657613-9f3515b0c78f?w=400&h=500&fit=crop",
    likes: 982,
    tags: ["professional", "chic", "workwear"],
  },
  {
    id: "6",
    name: "Festival Ready",
    creator: "boho_soul",
    avatar: "https://images.unsplash.com/photo-1524504388940-b1c1722653e1?w=100&h=100&fit=crop",
    image: "https://images.unsplash.com/photo-1496747611176-843222e1e57c?w=400&h=500&fit=crop",
    likes: 2109,
    tags: ["festival", "boho", "summer"],
  },
];

const Trending = () => {
  const handleLike = () => {
    toast.success("Added to your favorites! 💜");
  };

  const handleTryOutfit = () => {
    toast.info("Opening outfit in builder...");
  };

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-24 pb-12">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-8">
            <div>
              <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
                Trending Now 🔥
              </h1>
              <p className="text-muted-foreground">
                Discover what's hot and get inspired by the community
              </p>
            </div>
            <Button variant="glass" size="lg">
              <Filter className="w-5 h-5" />
              Filters
            </Button>
          </div>

          {/* AI Recommendations Banner */}
          <div className="glass-card rounded-3xl p-6 md:p-8 mb-8 relative overflow-hidden">
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/10 rounded-full blur-3xl" />
            <div className="absolute bottom-0 left-0 w-48 h-48 bg-accent/10 rounded-full blur-3xl" />
            
            <div className="relative z-10 flex flex-col md:flex-row items-center justify-between gap-6">
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-gradient-to-br from-primary to-accent flex items-center justify-center">
                  <Sparkles className="w-7 h-7 text-primary-foreground" />
                </div>
                <div>
                  <h2 className="text-xl font-semibold text-foreground">AI Style Recommendations</h2>
                  <p className="text-muted-foreground">Get personalized outfit suggestions based on your style</p>
                </div>
              </div>
              <Button variant="hero">
                Get Recommendations
                <ArrowRight className="w-5 h-5" />
              </Button>
            </div>
          </div>

          {/* Categories */}
          <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
            <Button variant="default" size="sm">All Styles</Button>
            <Button variant="ghost" size="sm">Streetwear</Button>
            <Button variant="ghost" size="sm">Minimal</Button>
            <Button variant="ghost" size="sm">Y2K</Button>
            <Button variant="ghost" size="sm">Preppy</Button>
            <Button variant="ghost" size="sm">Boho</Button>
            <Button variant="ghost" size="sm">Cottagecore</Button>
          </div>

          {/* Trending Grid */}
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {trendingOutfits.map((outfit) => (
              <div
                key={outfit.id}
                className="group glass-card rounded-3xl overflow-hidden hover-lift"
              >
                {/* Image */}
                <div className="relative aspect-[4/5] overflow-hidden">
                  <img
                    src={outfit.image}
                    alt={outfit.name}
                    className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                  {/* AI Badge */}
                  {outfit.isAISuggested && (
                    <div className="absolute top-4 left-4">
                      <div className="flex items-center gap-1.5 px-3 py-1.5 rounded-full bg-gradient-to-r from-primary to-accent text-primary-foreground text-xs font-medium">
                        <Sparkles className="w-3 h-3" />
                        AI Pick
                      </div>
                    </div>
                  )}

                  {/* Actions Overlay */}
                  <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity">
                    <Link to="/builder">
                      <Button variant="glass" size="sm" onClick={handleTryOutfit}>
                        Try This Look
                      </Button>
                    </Link>
                    <Button
                      variant="glass"
                      size="icon"
                      className="h-9 w-9"
                      onClick={handleLike}
                    >
                      <Heart className="w-4 h-4" />
                    </Button>
                  </div>
                </div>

                {/* Content */}
                <div className="p-4">
                  {/* Creator */}
                  <div className="flex items-center gap-3 mb-3">
                    <img
                      src={outfit.avatar}
                      alt={outfit.creator}
                      className="w-8 h-8 rounded-full object-cover"
                    />
                    <span className="text-sm text-muted-foreground">@{outfit.creator}</span>
                  </div>

                  <h3 className="font-semibold text-foreground mb-2">{outfit.name}</h3>

                  {/* Tags */}
                  <div className="flex flex-wrap gap-2 mb-3">
                    {outfit.tags.map((tag) => (
                      <span
                        key={tag}
                        className="px-2 py-1 rounded-lg bg-muted text-muted-foreground text-xs"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>

                  {/* Stats */}
                  <div className="flex items-center gap-4 text-sm text-muted-foreground">
                    <div className="flex items-center gap-1">
                      <Heart className="w-4 h-4" />
                      {outfit.likes.toLocaleString()}
                    </div>
                    <div className="flex items-center gap-1">
                      <TrendingUp className="w-4 h-4" />
                      Trending
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>

          {/* Load More */}
          <div className="text-center mt-12">
            <Button variant="outline" size="lg">
              Load More Outfits
            </Button>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Trending;
