import { useState } from "react";
import { motion } from "framer-motion";
import { LogOut, Edit2, Check, X, Shield } from "lucide-react";
import { Button, Card, Input } from "@/components/ui/beautiful-ui";
import { useAuth } from "@/hooks/use-auth";
import { useGetProfile, useUpdateProfile } from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";

export default function Profile() {
  const { user, isGuest, logout } = useAuth();
  const { data: profile, refetch } = useGetProfile({ query: { enabled: !isGuest } });
  const updateMutation = useUpdateProfile();
  const { toast } = useToast();
  
  const [isEditing, setIsEditing] = useState(false);
  const [editForm, setEditForm] = useState({ name: "", phone: "" });

  const startEdit = () => {
    setEditForm({ name: profile?.name || user?.name || "", phone: profile?.phone || "" });
    setIsEditing(true);
  };

  const handleSave = async () => {
    try {
      await updateMutation.mutateAsync({ data: editForm });
      await refetch();
      setIsEditing(false);
      toast({ description: "Profile updated successfully" });
    } catch {
      toast({ description: "Failed to update profile", variant: "destructive" });
    }
  };

  const initials = (profile?.name || user?.name || "Guest").substring(0, 2).toUpperCase();

  return (
    <div className="px-6 h-full flex flex-col">
      <header className="mb-8 mt-4 flex justify-between items-center">
        <h1 className="text-3xl font-display font-bold text-foreground">Profile</h1>
        <button onClick={logout} className="p-2 text-destructive bg-destructive/10 rounded-xl hover:bg-destructive hover:text-white transition-colors">
          <LogOut className="w-5 h-5" />
        </button>
      </header>

      <div className="flex flex-col items-center mb-8">
        <div className="w-24 h-24 rounded-full bg-gradient-to-br from-primary to-accent p-1 shadow-xl mb-4 relative">
          <div className="w-full h-full bg-card rounded-full flex items-center justify-center text-3xl font-black text-primary">
            {initials}
          </div>
          {isGuest && (
            <div className="absolute bottom-0 right-0 bg-card p-1 rounded-full shadow-sm">
              <Shield className="w-5 h-5 text-muted-foreground" />
            </div>
          )}
        </div>
        
        {isEditing ? (
          <div className="w-full max-w-xs space-y-3 mt-2">
            <Input 
              value={editForm.name} 
              onChange={e => setEditForm({...editForm, name: e.target.value})} 
              placeholder="Your Name"
            />
            <Input 
              value={editForm.phone} 
              onChange={e => setEditForm({...editForm, phone: e.target.value})} 
              placeholder="Phone Number"
            />
            <div className="flex gap-2 mt-2">
              <Button size="sm" onClick={handleSave} isLoading={updateMutation.isPending} className="flex-1">
                <Check className="w-4 h-4 mr-1" /> Save
              </Button>
              <Button size="sm" variant="outline" onClick={() => setIsEditing(false)} className="flex-1">
                <X className="w-4 h-4 mr-1" /> Cancel
              </Button>
            </div>
          </div>
        ) : (
          <div className="text-center relative group">
            <h2 className="text-2xl font-bold">{profile?.name || user?.name || "Guest User"}</h2>
            <p className="text-muted-foreground">{profile?.email || user?.email || "No account linked"}</p>
            {profile?.phone && <p className="text-sm font-medium mt-1">{profile.phone}</p>}
            
            {!isGuest && (
              <button onClick={startEdit} className="mt-3 text-sm text-primary font-medium flex items-center gap-1 mx-auto bg-primary/5 px-3 py-1 rounded-full hover:bg-primary/10 transition-colors">
                <Edit2 className="w-3.5 h-3.5" /> Edit Profile
              </button>
            )}
          </div>
        )}
      </div>

      <h3 className="font-bold text-lg mb-4">Your Stats</h3>
      <div className="grid grid-cols-2 gap-4">
        <Card className="p-5 flex flex-col items-center justify-center text-center bg-primary/5 border-primary/20">
          <span className="text-4xl font-black text-primary mb-1">{profile?.totalScans || 0}</span>
          <span className="text-sm font-medium text-muted-foreground">Total Scans</span>
        </Card>
        <Card className="p-5 flex flex-col items-center justify-center text-center bg-accent/5 border-accent/20">
          <span className="text-4xl font-black text-accent mb-1">{profile?.itemsDetected || 0}</span>
          <span className="text-sm font-medium text-muted-foreground">Items Found</span>
        </Card>
      </div>

      {isGuest && (
        <Card className="mt-8 bg-card border-dashed border-2 p-6 text-center">
          <h4 className="font-bold mb-2">Unlock Full Experience</h4>
          <p className="text-sm text-muted-foreground mb-4">Create an account to save history, post to community, and track your stats.</p>
          <Button variant="primary" className="w-full" onClick={() => window.location.href = "/signup"}>
            Sign Up Now
          </Button>
        </Card>
      )}
    </div>
  );
}
