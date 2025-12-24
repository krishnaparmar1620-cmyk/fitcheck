import { useState } from "react";
import { Navbar } from "@/components/layout/Navbar";
import { Footer } from "@/components/layout/Footer";
import { Button } from "@/components/ui/button";
import { 
  User, Settings, Heart, Grid3X3, Bookmark, Share2, 
  Edit3, Camera, LogOut, Bell, Shield, Palette 
} from "lucide-react";
import { Link } from "react-router-dom";
import { toast } from "sonner";

const Profile = () => {
  const [activeTab, setActiveTab] = useState("outfits");

  const handleEditProfile = () => {
    toast.info("Profile editing coming soon!");
  };

  const handleShare = () => {
    toast.success("Profile link copied! 🔗");
  };

  const stats = [
    { label: "Outfits", value: 24 },
    { label: "Followers", value: "1.2K" },
    { label: "Following", value: 348 },
  ];

  const tabs = [
    { id: "outfits", label: "My Outfits", icon: Grid3X3 },
    { id: "favorites", label: "Favorites", icon: Heart },
    { id: "saved", label: "Saved", icon: Bookmark },
  ];

  const settingsItems = [
    { icon: Bell, label: "Notifications", description: "Manage your alerts" },
    { icon: Shield, label: "Privacy", description: "Control your visibility" },
    { icon: Palette, label: "Appearance", description: "Customize your look" },
    { icon: LogOut, label: "Log Out", description: "Sign out of your account" },
  ];

  return (
    <div className="min-h-screen bg-background">
      <Navbar />
      <main className="pt-24 pb-12">
        <div className="container mx-auto px-4">
          {/* Profile Header */}
          <div className="glass-card rounded-3xl p-8 mb-8 relative overflow-hidden">
            {/* Background Pattern */}
            <div className="absolute inset-0 opacity-50 gradient-hero" />
            <div className="absolute top-0 right-0 w-64 h-64 bg-primary/20 rounded-full blur-3xl" />
            
            <div className="relative z-10">
              <div className="flex flex-col md:flex-row items-center md:items-start gap-6">
                {/* Avatar */}
                <div className="relative group">
                  <div className="w-28 h-28 rounded-3xl bg-gradient-to-br from-primary to-accent p-1">
                    <div className="w-full h-full rounded-[calc(1.5rem-4px)] bg-card flex items-center justify-center overflow-hidden">
                      <img
                        src="https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=200&h=200&fit=crop"
                        alt="Profile"
                        className="w-full h-full object-cover"
                      />
                    </div>
                  </div>
                  <button className="absolute bottom-0 right-0 w-8 h-8 rounded-xl bg-primary flex items-center justify-center text-primary-foreground shadow-lg opacity-0 group-hover:opacity-100 transition-opacity">
                    <Camera className="w-4 h-4" />
                  </button>
                </div>

                {/* Info */}
                <div className="flex-1 text-center md:text-left">
                  <h1 className="text-2xl font-bold text-foreground mb-1">
                    Sarah Mitchell
                  </h1>
                  <p className="text-muted-foreground mb-4">@fashionista_sarah</p>
                  <p className="text-foreground/80 max-w-md mb-4">
                    Fashion enthusiast 💜 Creating daily inspo ✨ Based in NYC 🗽
                  </p>

                  {/* Stats */}
                  <div className="flex items-center justify-center md:justify-start gap-8 mb-4">
                    {stats.map((stat) => (
                      <div key={stat.label}>
                        <p className="text-xl font-bold text-foreground">{stat.value}</p>
                        <p className="text-sm text-muted-foreground">{stat.label}</p>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Actions */}
                <div className="flex gap-3">
                  <Button variant="glass" size="icon" onClick={handleShare}>
                    <Share2 className="w-5 h-5" />
                  </Button>
                  <Button variant="hero" onClick={handleEditProfile}>
                    <Edit3 className="w-4 h-4" />
                    Edit Profile
                  </Button>
                </div>
              </div>
            </div>
          </div>

          {/* Content Grid */}
          <div className="grid lg:grid-cols-3 gap-8">
            {/* Main Content */}
            <div className="lg:col-span-2">
              {/* Tabs */}
              <div className="flex gap-2 mb-6 overflow-x-auto pb-2">
                {tabs.map((tab) => (
                  <Button
                    key={tab.id}
                    variant={activeTab === tab.id ? "default" : "ghost"}
                    size="sm"
                    onClick={() => setActiveTab(tab.id)}
                  >
                    <tab.icon className="w-4 h-4" />
                    {tab.label}
                  </Button>
                ))}
              </div>

              {/* Outfits Grid */}
              <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
                {[1, 2, 3, 4, 5, 6].map((i) => (
                  <div
                    key={i}
                    className="aspect-square rounded-2xl overflow-hidden bg-muted hover-lift cursor-pointer"
                  >
                    <img
                      src={`https://images.unsplash.com/photo-${
                        1490481651871 + i * 1000000
                      }-ab68de25d43d?w=300&h=300&fit=crop`}
                      alt={`Outfit ${i}`}
                      className="w-full h-full object-cover"
                    />
                  </div>
                ))}
              </div>

              {/* Load More */}
              <div className="text-center mt-8">
                <Button variant="outline">Load More</Button>
              </div>
            </div>

            {/* Sidebar */}
            <div className="space-y-6">
              {/* Quick Actions */}
              <div className="glass-card rounded-2xl p-6">
                <h3 className="font-semibold text-foreground mb-4">Quick Actions</h3>
                <div className="space-y-2">
                  <Link to="/builder" className="block">
                    <Button variant="ghost" className="w-full justify-start">
                      <Grid3X3 className="w-4 h-4" />
                      Create New Outfit
                    </Button>
                  </Link>
                  <Link to="/closet" className="block">
                    <Button variant="ghost" className="w-full justify-start">
                      <Heart className="w-4 h-4" />
                      View My Closet
                    </Button>
                  </Link>
                  <Link to="/trending" className="block">
                    <Button variant="ghost" className="w-full justify-start">
                      <Bookmark className="w-4 h-4" />
                      Browse Trending
                    </Button>
                  </Link>
                </div>
              </div>

              {/* Settings */}
              <div className="glass-card rounded-2xl p-6">
                <h3 className="font-semibold text-foreground mb-4 flex items-center gap-2">
                  <Settings className="w-4 h-4" />
                  Settings
                </h3>
                <div className="space-y-1">
                  {settingsItems.map((item) => (
                    <button
                      key={item.label}
                      className="w-full flex items-center gap-3 p-3 rounded-xl hover:bg-muted transition-colors text-left"
                      onClick={() => toast.info(`${item.label} settings coming soon!`)}
                    >
                      <div className="w-10 h-10 rounded-xl bg-muted flex items-center justify-center">
                        <item.icon className="w-5 h-5 text-muted-foreground" />
                      </div>
                      <div>
                        <p className="font-medium text-foreground text-sm">{item.label}</p>
                        <p className="text-xs text-muted-foreground">{item.description}</p>
                      </div>
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>
      </main>
      <Footer />
    </div>
  );
};

export default Profile;
