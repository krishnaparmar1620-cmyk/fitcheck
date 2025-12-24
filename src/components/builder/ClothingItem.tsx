import { cn } from "@/lib/utils";
import { Plus, Check } from "lucide-react";

export interface ClothingItemData {
  id: string;
  name: string;
  category: "tops" | "bottoms" | "shoes" | "accessories";
  image?: string;
  imageUrl?: string;
  color?: string;
  variants?: { color: string; image: string }[];
}

interface ClothingItemProps {
  item: ClothingItemData;
  isSelected?: boolean;
  onSelect?: (item: ClothingItemData) => void;
  size?: "sm" | "md" | "lg";
}

export const ClothingItem = ({
  item,
  isSelected = false,
  onSelect,
  size = "md",
}: ClothingItemProps) => {
  const sizeClasses = {
    sm: "w-20 h-20",
    md: "w-28 h-28",
    lg: "w-36 h-36",
  };

  return (
    <button
      onClick={() => onSelect?.(item)}
      className={cn(
        "relative group rounded-2xl overflow-hidden transition-all duration-300 hover-lift",
        sizeClasses[size],
        isSelected
          ? "ring-2 ring-primary ring-offset-2 ring-offset-background"
          : "ring-1 ring-border"
      )}
    >
      <img
        src={item.image || item.imageUrl}
        alt={item.name}
        className="w-full h-full object-cover"
      />
      
      {/* Hover Overlay */}
      <div
        className={cn(
          "absolute inset-0 flex items-center justify-center transition-opacity duration-300",
          isSelected
            ? "bg-primary/20 opacity-100"
            : "bg-foreground/0 group-hover:bg-foreground/10 opacity-0 group-hover:opacity-100"
        )}
      >
        {isSelected ? (
          <div className="w-8 h-8 rounded-full bg-primary flex items-center justify-center">
            <Check className="w-4 h-4 text-primary-foreground" />
          </div>
        ) : (
          <div className="w-8 h-8 rounded-full bg-card/90 backdrop-blur-sm flex items-center justify-center shadow-lg">
            <Plus className="w-4 h-4 text-foreground" />
          </div>
        )}
      </div>

      {/* Item Name Tooltip */}
      <div className="absolute bottom-0 left-0 right-0 p-2 bg-gradient-to-t from-foreground/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity">
        <p className="text-xs font-medium text-card truncate">{item.name}</p>
      </div>
    </button>
  );
};
