import { useState, useEffect } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { CategoryPanel } from "@/components/builder/CategoryPanel";
import { OutfitCanvas } from "@/components/builder/OutfitCanvas";
import { UploadItem } from "@/components/builder/UploadItem";
import { ClothingItemData } from "@/components/builder/ClothingItem";
import { getItemsByCategory } from "@/data/clothingItems";
import { Shirt, CircleDot, Footprints, Watch } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";

type CategoryType = "tops" | "bottoms" | "shoes" | "accessories";

const Builder = () => {
  const [selectedItems, setSelectedItems] = useState<ClothingItemData[]>([]);
  const [userItems, setUserItems] = useState<ClothingItemData[]>([]);
  const [outfitName, setOutfitName] = useState("");
  const [saving, setSaving] = useState(false);
  const { user } = useAuth();
  const { toast } = useToast();

  useEffect(() => {
    if (user) {
      fetchUserWardrobe();
    }
  }, [user]);

  const fetchUserWardrobe = async () => {
    if (!user) return;
    
    const { data, error } = await supabase
      .from("user_wardrobe")
      .select("*")
      .eq("user_id", user.id);

    if (error) {
      console.error("Error fetching wardrobe:", error);
      return;
    }

    const items: ClothingItemData[] = data.map((item) => ({
      id: item.id,
      name: item.name,
      category: item.category as CategoryType,
      imageUrl: item.image_url,
      color: item.color || undefined,
    }));

    setUserItems(items);
  };

  const handleItemSelect = (item: ClothingItemData) => {
    setSelectedItems((prev) => {
      const isSelected = prev.some((i) => i.id === item.id);
      if (isSelected) {
        return prev.filter((i) => i.id !== item.id);
      }
      return [...prev, item];
    });
  };

  const handleRemoveItem = (itemId: string) => {
    setSelectedItems((prev) => prev.filter((i) => i.id !== itemId));
  };

  const handleReorderItem = (itemId: string, direction: "up" | "down") => {
    setSelectedItems((prev) => {
      const index = prev.findIndex((i) => i.id === itemId);
      if (index === -1) return prev;

      const newItems = [...prev];
      const newIndex = direction === "up" ? index - 1 : index + 1;

      if (newIndex < 0 || newIndex >= newItems.length) return prev;

      [newItems[index], newItems[newIndex]] = [newItems[newIndex], newItems[index]];
      return newItems;
    });
  };

  const handleClear = () => {
    setSelectedItems([]);
  };

  const handleSaveOutfit = async () => {
    if (!user) {
      toast({
        title: "Sign in required",
        description: "Please sign in to save outfits",
        variant: "destructive",
      });
      return;
    }

    if (selectedItems.length === 0) {
      toast({
        title: "No items selected",
        description: "Add some items to your outfit first",
        variant: "destructive",
      });
      return;
    }

    setSaving(true);
    try {
      const outfitData = {
        user_id: user.id,
        name: outfitName || `Outfit ${new Date().toLocaleDateString()}`,
        items: JSON.parse(JSON.stringify(selectedItems)),
      };

      const { error } = await supabase.from("saved_outfits").insert(outfitData);

      if (error) throw error;

      toast({
        title: "Outfit saved! 💫",
        description: "Check it out in your closet",
      });
      setOutfitName("");
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : "Save failed";
      toast({
        title: "Save failed",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setSaving(false);
    }
  };

  // Combine default items with user items
  const getCombinedItems = (category: CategoryType) => {
    const defaultItems = getItemsByCategory(category);
    const userCategoryItems = userItems.filter((item) => item.category === category);
    return [...userCategoryItems, ...defaultItems];
  };

  const categories = [
    { title: "Tops", icon: <Shirt className="w-5 h-5" />, items: getCombinedItems("tops") },
    { title: "Bottoms", icon: <CircleDot className="w-5 h-5" />, items: getCombinedItems("bottoms") },
    { title: "Shoes", icon: <Footprints className="w-5 h-5" />, items: getCombinedItems("shoes") },
    { title: "Accessories", icon: <Watch className="w-5 h-5" />, items: getCombinedItems("accessories") },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-24 pb-12">
        <div className="container mx-auto px-4">
          {/* Header */}
          <div className="text-center mb-8">
            <h1 className="text-3xl md:text-4xl font-bold text-foreground mb-2">
              Outfit Builder ✨
            </h1>
            <p className="text-muted-foreground">
              Mix and match items to create your perfect fit
            </p>
          </div>

          {/* Builder Grid */}
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Left Panel - Categories */}
            <div className="lg:col-span-1 space-y-4">
              <h2 className="text-lg font-semibold text-foreground mb-4">
                Wardrobe
              </h2>
              
              {/* Upload Component */}
              <UploadItem onUploadComplete={fetchUserWardrobe} />
              
              {categories.map((category) => (
                <CategoryPanel
                  key={category.title}
                  title={category.title}
                  icon={category.icon}
                  items={category.items}
                  selectedItems={selectedItems}
                  onItemSelect={handleItemSelect}
                  defaultExpanded={category.title === "Tops"}
                />
              ))}
            </div>

            {/* Right Panel - Canvas */}
            <div className="lg:col-span-2 space-y-4">
              <OutfitCanvas
                items={selectedItems}
                onRemoveItem={handleRemoveItem}
                onReorderItem={handleReorderItem}
                onClear={handleClear}
              />
              
              {/* Save Outfit Section */}
              {user && selectedItems.length > 0 && (
                <div className="glass-card rounded-2xl p-4 flex flex-col sm:flex-row gap-3 items-stretch sm:items-center">
                  <Input
                    placeholder="Name your outfit..."
                    value={outfitName}
                    onChange={(e) => setOutfitName(e.target.value)}
                    className="flex-1"
                  />
                  <Button
                    variant="hero"
                    onClick={handleSaveOutfit}
                    disabled={saving}
                  >
                    {saving ? "Saving..." : "Save to Closet"}
                  </Button>
                </div>
              )}
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Builder;
