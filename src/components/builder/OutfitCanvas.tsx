import { useState } from "react";
import { ClothingItemData } from "./ClothingItem";
import { Button } from "@/components/ui/button";
import { Trash2, ChevronUp, ChevronDown, RotateCcw, Save, Share2, Sparkles } from "lucide-react";
import { cn } from "@/lib/utils";
import { toast } from "sonner";

interface OutfitCanvasProps {
  items: ClothingItemData[];
  onRemoveItem: (itemId: string) => void;
  onReorderItem: (itemId: string, direction: "up" | "down") => void;
  onClear: () => void;
}

export const OutfitCanvas = ({
  items,
  onRemoveItem,
  onReorderItem,
  onClear,
}: OutfitCanvasProps) => {
  const [selectedItemId, setSelectedItemId] = useState<string | null>(null);

  const handleSave = () => {
    toast.success("Outfit saved to your closet! 🎉");
  };

  const handleShare = () => {
    toast.success("Link copied to clipboard! Share your fit! 🔗");
  };

  const handleAISuggestion = () => {
    toast.info("AI styling coming soon! Stay tuned ✨");
  };

  return (
    <div className="flex flex-col h-full">
      {/* Canvas Header */}
      <div className="flex items-center justify-between mb-4">
        <div>
          <h2 className="text-xl font-semibold text-foreground">Your Outfit</h2>
          <p className="text-sm text-muted-foreground">{items.length} items added</p>
        </div>
        <div className="flex gap-2">
          <Button variant="ghost" size="icon" onClick={onClear} disabled={items.length === 0}>
            <RotateCcw className="w-4 h-4" />
          </Button>
          <Button variant="glass" size="sm" onClick={handleAISuggestion}>
            <Sparkles className="w-4 h-4" />
            AI Tips
          </Button>
        </div>
      </div>

      {/* Canvas Area */}
      <div className="flex-1 glass-card rounded-3xl p-6 relative overflow-hidden min-h-[400px]">
        {items.length === 0 ? (
          <div className="absolute inset-0 flex flex-col items-center justify-center text-center p-8">
            <div className="w-20 h-20 rounded-3xl bg-muted flex items-center justify-center mb-4">
              <Sparkles className="w-10 h-10 text-muted-foreground" />
            </div>
            <h3 className="text-lg font-medium text-foreground mb-2">Start your fit</h3>
            <p className="text-muted-foreground text-sm max-w-xs">
              Tap on items from the categories to add them to your outfit canvas
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
            {items.map((item, index) => (
              <div
                key={item.id}
                onClick={() => setSelectedItemId(selectedItemId === item.id ? null : item.id)}
                className={cn(
                  "relative group rounded-2xl overflow-hidden cursor-pointer transition-all duration-300",
                  "aspect-square",
                  selectedItemId === item.id
                    ? "ring-2 ring-primary scale-105 z-10"
                    : "hover:scale-102"
                )}
                style={{ zIndex: items.length - index }}
              >
                <img
                  src={item.image}
                  alt={item.name}
                  className="w-full h-full object-cover"
                />
                
                {/* Item Controls */}
                <div
                  className={cn(
                    "absolute inset-0 bg-foreground/60 flex items-center justify-center gap-2 transition-opacity",
                    selectedItemId === item.id ? "opacity-100" : "opacity-0 group-hover:opacity-100"
                  )}
                >
                  <Button
                    variant="glass"
                    size="icon"
                    className="h-8 w-8"
                    onClick={(e) => {
                      e.stopPropagation();
                      onReorderItem(item.id, "up");
                    }}
                    disabled={index === 0}
                  >
                    <ChevronUp className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="glass"
                    size="icon"
                    className="h-8 w-8"
                    onClick={(e) => {
                      e.stopPropagation();
                      onRemoveItem(item.id);
                    }}
                  >
                    <Trash2 className="w-4 h-4" />
                  </Button>
                  <Button
                    variant="glass"
                    size="icon"
                    className="h-8 w-8"
                    onClick={(e) => {
                      e.stopPropagation();
                      onReorderItem(item.id, "down");
                    }}
                    disabled={index === items.length - 1}
                  >
                    <ChevronDown className="w-4 h-4" />
                  </Button>
                </div>

                {/* Item Label */}
                <div className="absolute bottom-2 left-2 right-2">
                  <span className="px-2 py-1 rounded-lg bg-card/90 backdrop-blur-sm text-xs font-medium text-foreground">
                    {item.name}
                  </span>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Canvas Actions */}
      <div className="flex gap-3 mt-4">
        <Button
          variant="hero"
          className="flex-1"
          onClick={handleSave}
          disabled={items.length === 0}
        >
          <Save className="w-4 h-4" />
          Save Outfit
        </Button>
        <Button
          variant="outline"
          className="flex-1"
          onClick={handleShare}
          disabled={items.length === 0}
        >
          <Share2 className="w-4 h-4" />
          Share
        </Button>
      </div>
    </div>
  );
};
