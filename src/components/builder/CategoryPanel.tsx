import { useState } from "react";
import { ClothingItem, ClothingItemData } from "./ClothingItem";
import { cn } from "@/lib/utils";
import { ChevronDown, ChevronUp } from "lucide-react";

interface CategoryPanelProps {
  title: string;
  icon: React.ReactNode;
  items: ClothingItemData[];
  selectedItems: ClothingItemData[];
  onItemSelect: (item: ClothingItemData) => void;
  defaultExpanded?: boolean;
}

export const CategoryPanel = ({
  title,
  icon,
  items,
  selectedItems,
  onItemSelect,
  defaultExpanded = true,
}: CategoryPanelProps) => {
  const [isExpanded, setIsExpanded] = useState(defaultExpanded);

  const selectedIds = selectedItems.map((item) => item.id);

  return (
    <div className="glass-card rounded-2xl overflow-hidden">
      {/* Header */}
      <button
        onClick={() => setIsExpanded(!isExpanded)}
        className="w-full flex items-center justify-between p-4 hover:bg-muted/50 transition-colors"
      >
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-xl bg-primary/10 flex items-center justify-center text-primary">
            {icon}
          </div>
          <div className="text-left">
            <h3 className="font-semibold text-foreground">{title}</h3>
            <p className="text-sm text-muted-foreground">{items.length} items</p>
          </div>
        </div>
        <div className="flex items-center gap-2">
          {selectedItems.filter(i => items.some(item => item.id === i.id)).length > 0 && (
            <span className="px-2 py-1 rounded-full bg-primary/10 text-primary text-xs font-medium">
              {selectedItems.filter(i => items.some(item => item.id === i.id)).length} selected
            </span>
          )}
          {isExpanded ? (
            <ChevronUp className="w-5 h-5 text-muted-foreground" />
          ) : (
            <ChevronDown className="w-5 h-5 text-muted-foreground" />
          )}
        </div>
      </button>

      {/* Content */}
      <div
        className={cn(
          "grid grid-cols-3 gap-3 px-4 pb-4 transition-all duration-300",
          isExpanded ? "opacity-100" : "hidden opacity-0 h-0 pb-0"
        )}
      >
        {items.map((item) => (
          <ClothingItem
            key={item.id}
            item={item}
            isSelected={selectedIds.includes(item.id)}
            onSelect={onItemSelect}
            size="sm"
          />
        ))}
      </div>
    </div>
  );
};
