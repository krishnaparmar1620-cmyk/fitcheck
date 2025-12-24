import { useState, useEffect } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { Plus, Trash2, Heart, Share2, MoreHorizontal } from "lucide-react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { ClothingItemData } from "@/components/builder/ClothingItem";

interface SavedOutfit {
  id: string;
  name: string;
  items: ClothingItemData[];
  isFavorite: boolean;
  createdAt: string;
}

const Closet = () => {
  const [outfits, setOutfits] = useState<SavedOutfit[]>([]);
  const [loading, setLoading] = useState(true);
  const { user } = useAuth();

  useEffect(() => {
    if (user) {
      fetchOutfits();
    } else {
      setLoading(false);
    }
  }, [user]);

  const fetchOutfits = async () => {
    if (!user) return;

    const { data, error } = await supabase
      .from("saved_outfits")
      .select("*")
      .eq("user_id", user.id)
      .order("created_at", { ascending: false });

    if (error) {
      console.error("Error fetching outfits:", error);
      return;
    }

    const formattedOutfits: SavedOutfit[] = data.map((outfit) => ({
      id: outfit.id,
      name: outfit.name,
      items: (outfit.items as unknown as ClothingItemData[]) || [],
      isFavorite: false,
      createdAt: new Date(outfit.created_at).toLocaleDateString(),
    }));

    setOutfits(formattedOutfits);
    setLoading(false);
  };

  const toggleFavorite = (id: string) => {
    setOutfits((prev) =>
      prev.map((outfit) =>
        outfit.id === id ? { ...outfit, isFavorite: !outfit.isFavorite } : outfit
      )
    );
    toast.success("Updated favorites! 💜");
  };

  const deleteOutfit = async (id: string) => {
    const { error } = await supabase
      .from("saved_outfits")
      .delete()
      .eq("id", id);

    if (error) {
      toast.error("Failed to delete outfit");
      return;
    }

    setOutfits((prev) => prev.filter((outfit) => outfit.id !== id));
    toast.success("Outfit removed from closet");
  };

  const getOutfitImage = (outfit: SavedOutfit) => {
    if (outfit.items.length > 0) {
      return outfit.items[0].image || outfit.items[0].imageUrl;
    }
    return "https://images.unsplash.com/photo-1490481651871-ab68de25d43d?w=400&h=500&fit=crop";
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
                My Closet 👗
              </h1>
              <p className="text-muted-foreground">
                {outfits.length} saved outfits ready to slay
              </p>
            </div>
            <Link to="/builder">
              <Button variant="hero" size="lg">
                <Plus className="w-5 h-5" />
                Create New Outfit
              </Button>
            </Link>
          </div>

          {/* Filters */}
          <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
            <Button variant="default" size="sm">All Outfits</Button>
            <Button variant="ghost" size="sm">Favorites</Button>
            <Button variant="ghost" size="sm">Recent</Button>
          </div>

          {/* Loading State */}
          {loading ? (
            <div className="text-center py-20">
              <div className="w-12 h-12 border-4 border-primary/30 border-t-primary rounded-full animate-spin mx-auto mb-4" />
              <p className="text-muted-foreground">Loading your closet...</p>
            </div>
          ) : !user ? (
            <div className="text-center py-20">
              <div className="w-24 h-24 rounded-3xl bg-muted mx-auto flex items-center justify-center mb-6">
                <Heart className="w-12 h-12 text-muted-foreground" />
              </div>
              <h2 className="text-2xl font-semibold text-foreground mb-2">
                Sign in to see your closet
              </h2>
              <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                Create an account to save and manage your outfits
              </p>
              <Link to="/auth">
                <Button variant="hero" size="lg">
                  Sign In
                </Button>
              </Link>
            </div>
          ) : outfits.length === 0 ? (
            <div className="text-center py-20">
              <div className="w-24 h-24 rounded-3xl bg-muted mx-auto flex items-center justify-center mb-6">
                <Plus className="w-12 h-12 text-muted-foreground" />
              </div>
              <h2 className="text-2xl font-semibold text-foreground mb-2">
                Your closet is empty
              </h2>
              <p className="text-muted-foreground mb-6 max-w-md mx-auto">
                Start creating outfits in the builder and save them here for later
              </p>
              <Link to="/builder">
                <Button variant="hero" size="lg">
                  Create Your First Outfit
                </Button>
              </Link>
            </div>
          ) : (
            <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
              {outfits.map((outfit) => (
                <div
                  key={outfit.id}
                  className="group glass-card rounded-3xl overflow-hidden hover-lift"
                >
                  {/* Image */}
                  <div className="relative aspect-[4/5] overflow-hidden">
                    <img
                      src={getOutfitImage(outfit)}
                      alt={outfit.name}
                      className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-foreground/60 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity" />

                    {/* Actions Overlay */}
                    <div className="absolute bottom-4 left-4 right-4 flex items-center justify-between opacity-0 group-hover:opacity-100 transition-opacity">
                      <Button variant="glass" size="sm">
                        <Share2 className="w-4 h-4" />
                        Share
                      </Button>
                      <div className="flex gap-2">
                        <Button
                          variant="glass"
                          size="icon"
                          className="h-9 w-9"
                          onClick={() => toggleFavorite(outfit.id)}
                        >
                          <Heart
                            className={`w-4 h-4 ${outfit.isFavorite ? "fill-accent text-accent" : ""}`}
                          />
                        </Button>
                        <Button
                          variant="glass"
                          size="icon"
                          className="h-9 w-9"
                          onClick={() => deleteOutfit(outfit.id)}
                        >
                          <Trash2 className="w-4 h-4" />
                        </Button>
                      </div>
                    </div>

                    {/* Favorite Badge */}
                    {outfit.isFavorite && (
                      <div className="absolute top-4 right-4">
                        <div className="w-8 h-8 rounded-full bg-accent flex items-center justify-center">
                          <Heart className="w-4 h-4 fill-accent-foreground text-accent-foreground" />
                        </div>
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-4">
                    <div className="flex items-start justify-between">
                      <div>
                        <h3 className="font-semibold text-foreground">{outfit.name}</h3>
                        <p className="text-sm text-muted-foreground">
                          {outfit.items.length} items • {outfit.createdAt}
                        </p>
                      </div>
                      <Button variant="ghost" size="icon" className="h-8 w-8">
                        <MoreHorizontal className="w-4 h-4" />
                      </Button>
                    </div>
                  </div>
                </div>
              ))}

              {/* Add New Card */}
              <Link to="/builder" className="group">
                <div className="glass-card rounded-3xl border-2 border-dashed border-border hover:border-primary/50 transition-colors h-full min-h-[400px] flex flex-col items-center justify-center p-8 text-center">
                  <div className="w-16 h-16 rounded-2xl bg-primary/10 flex items-center justify-center mb-4 transition-transform group-hover:scale-110">
                    <Plus className="w-8 h-8 text-primary" />
                  </div>
                  <h3 className="font-semibold text-foreground mb-2">Create New Outfit</h3>
                  <p className="text-sm text-muted-foreground">
                    Start mixing and matching
                  </p>
                </div>
              </Link>
            </div>
          )}
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Closet;
