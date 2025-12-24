import { useState, useRef } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Upload, Sparkles, X, Loader2 } from "lucide-react";
import { supabase } from "@/integrations/supabase/client";
import { useAuth } from "@/hooks/useAuth";
import { useToast } from "@/hooks/use-toast";

interface UploadItemProps {
  onUploadComplete?: () => void;
}

export const UploadItem = ({ onUploadComplete }: UploadItemProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [suggesting, setSuggesting] = useState(false);
  const [suggestion, setSuggestion] = useState<string | null>(null);
  const [preview, setPreview] = useState<string | null>(null);
  const [name, setName] = useState("");
  const [category, setCategory] = useState("tops");
  const [color, setColor] = useState("");
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { user } = useAuth();
  const { toast } = useToast();

  const handleFileSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      const reader = new FileReader();
      reader.onload = (e) => {
        setPreview(e.target?.result as string);
      };
      reader.readAsDataURL(file);
    }
  };

  const handleUpload = async () => {
    if (!user || !fileInputRef.current?.files?.[0] || !name) {
      toast({
        title: "Missing info",
        description: "Please add an image and name",
        variant: "destructive",
      });
      return;
    }

    setUploading(true);
    try {
      const file = fileInputRef.current.files[0];
      const fileExt = file.name.split(".").pop();
      const filePath = `${user.id}/${Date.now()}.${fileExt}`;

      // Upload to storage
      const { error: uploadError } = await supabase.storage
        .from("wardrobe")
        .upload(filePath, file);

      if (uploadError) throw uploadError;

      // Get public URL
      const { data: { publicUrl } } = supabase.storage
        .from("wardrobe")
        .getPublicUrl(filePath);

      // Save to database
      const { error: dbError } = await supabase.from("user_wardrobe").insert({
        user_id: user.id,
        name,
        category,
        color,
        image_url: publicUrl,
      });

      if (dbError) throw dbError;

      toast({
        title: "Added to your closet! 👗",
        description: "Your item has been saved",
      });

      // Get AI suggestions
      await getSuggestions(name, category, color);
      
      onUploadComplete?.();
      resetForm();
    } catch (error: unknown) {
      const errorMessage = error instanceof Error ? error.message : "Upload failed";
      toast({
        title: "Upload failed",
        description: errorMessage,
        variant: "destructive",
      });
    } finally {
      setUploading(false);
    }
  };

  const getSuggestions = async (itemName: string, itemCategory: string, itemColor: string) => {
    setSuggesting(true);
    try {
      const { data, error } = await supabase.functions.invoke("suggest-outfit", {
        body: {
          itemDescription: itemName,
          itemCategory,
          itemColor,
        },
      });

      if (error) throw error;
      setSuggestion(data.suggestion);
    } catch (error) {
      console.error("Suggestion error:", error);
      // Don't show error toast, just silently fail for suggestions
    } finally {
      setSuggesting(false);
    }
  };

  const resetForm = () => {
    setPreview(null);
    setName("");
    setCategory("tops");
    setColor("");
    if (fileInputRef.current) fileInputRef.current.value = "";
  };

  if (!user) {
    return (
      <div className="glass-card rounded-2xl p-6 text-center">
        <Upload className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
        <p className="text-muted-foreground mb-4">Sign in to upload your own items</p>
        <Button variant="hero" onClick={() => window.location.href = "/auth"}>
          Sign In
        </Button>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <Button
        variant="glass"
        className="w-full gap-2"
        onClick={() => setIsOpen(!isOpen)}
      >
        <Upload className="w-4 h-4" />
        Upload Your Item
      </Button>

      {isOpen && (
        <div className="glass-card rounded-2xl p-4 space-y-4 animate-slide-up">
          {/* File Upload */}
          <div
            className={`relative border-2 border-dashed rounded-xl p-6 text-center cursor-pointer transition-colors ${
              preview ? "border-primary" : "border-border hover:border-primary/50"
            }`}
            onClick={() => fileInputRef.current?.click()}
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={handleFileSelect}
            />
            {preview ? (
              <div className="relative">
                <img
                  src={preview}
                  alt="Preview"
                  className="max-h-32 mx-auto rounded-lg object-contain"
                />
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    setPreview(null);
                    if (fileInputRef.current) fileInputRef.current.value = "";
                  }}
                  className="absolute -top-2 -right-2 w-6 h-6 bg-destructive text-destructive-foreground rounded-full flex items-center justify-center"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>
            ) : (
              <>
                <Upload className="w-8 h-8 mx-auto mb-2 text-muted-foreground" />
                <p className="text-sm text-muted-foreground">
                  Click to upload your item
                </p>
              </>
            )}
          </div>

          {/* Form Fields */}
          <div className="space-y-3">
            <div>
              <Label htmlFor="name" className="text-sm">Item Name</Label>
              <Input
                id="name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Vintage Band Tee"
                className="mt-1"
              />
            </div>

            <div>
              <Label htmlFor="category" className="text-sm">Category</Label>
              <select
                id="category"
                value={category}
                onChange={(e) => setCategory(e.target.value)}
                className="w-full mt-1 h-10 px-3 rounded-lg border border-border bg-background text-foreground"
              >
                <option value="tops">Tops</option>
                <option value="bottoms">Bottoms</option>
                <option value="shoes">Shoes</option>
                <option value="accessories">Accessories</option>
              </select>
            </div>

            <div>
              <Label htmlFor="color" className="text-sm">Color (optional)</Label>
              <Input
                id="color"
                value={color}
                onChange={(e) => setColor(e.target.value)}
                placeholder="e.g., Black, Navy Blue"
                className="mt-1"
              />
            </div>
          </div>

          <Button
            variant="hero"
            className="w-full"
            onClick={handleUpload}
            disabled={uploading || !preview || !name}
          >
            {uploading ? (
              <>
                <Loader2 className="w-4 h-4 mr-2 animate-spin" />
                Uploading...
              </>
            ) : (
              <>
                <Sparkles className="w-4 h-4 mr-2" />
                Add & Get Style Tips
              </>
            )}
          </Button>
        </div>
      )}

      {/* AI Suggestions */}
      {(suggesting || suggestion) && (
        <div className="glass-card rounded-2xl p-4 animate-slide-up">
          <div className="flex items-center gap-2 mb-3">
            <Sparkles className="w-5 h-5 text-primary" />
            <h3 className="font-semibold text-foreground">AI Style Tips</h3>
          </div>
          {suggesting ? (
            <div className="flex items-center gap-2 text-muted-foreground">
              <Loader2 className="w-4 h-4 animate-spin" />
              <span>Getting styling suggestions...</span>
            </div>
          ) : (
            <div className="prose prose-sm max-w-none text-muted-foreground">
              <div className="whitespace-pre-wrap">{suggestion}</div>
            </div>
          )}
          {suggestion && (
            <Button
              variant="ghost"
              size="sm"
              className="mt-3"
              onClick={() => setSuggestion(null)}
            >
              Dismiss
            </Button>
          )}
        </div>
      )}
    </div>
  );
};
