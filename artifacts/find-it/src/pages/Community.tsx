import { useState } from "react";
import { motion } from "framer-motion";
import { format } from "date-fns";
import { MapPin, Phone, Mail, Plus } from "lucide-react";
import { Button, Card, Input } from "@/components/ui/beautiful-ui";
import { useGetCommunityListings, useCreateCommunityListing, type CommunityListingType } from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/use-auth";
import { Dialog, DialogContent, DialogHeader, DialogTitle, DialogTrigger } from "@/components/ui/dialog";
import { useForm } from "react-hook-form";

export default function Community() {
  const [tab, setTab] = useState<CommunityListingType>('lost');
  const { data: listings, refetch } = useGetCommunityListings({ params: { type: tab } });
  const { isGuest } = useAuth();
  const [isOpen, setIsOpen] = useState(false);
  
  return (
    <div className="px-6 h-full flex flex-col">
      <header className="mb-6 mt-4">
        <h1 className="text-3xl font-display font-bold text-foreground">Community</h1>
        <p className="text-muted-foreground text-sm mt-1">Help others find their belongings</p>
      </header>

      {/* Custom Tabs */}
      <div className="flex bg-muted/50 p-1 rounded-2xl mb-6 relative">
        <button 
          className={`flex-1 py-2.5 text-sm font-bold z-10 transition-colors ${tab === 'lost' ? 'text-primary' : 'text-muted-foreground'}`}
          onClick={() => setTab('lost')}
        >
          Lost Items
        </button>
        <button 
          className={`flex-1 py-2.5 text-sm font-bold z-10 transition-colors ${tab === 'found' ? 'text-primary' : 'text-muted-foreground'}`}
          onClick={() => setTab('found')}
        >
          Found Items
        </button>
        <motion.div 
          className="absolute top-1 bottom-1 w-[calc(50%-4px)] bg-card rounded-xl shadow-sm border border-border/50"
          animate={{ left: tab === 'lost' ? '4px' : 'calc(50% + 2px)' }}
          transition={{ type: "spring", bounce: 0.2, duration: 0.5 }}
        />
      </div>

      <div className="flex-1 overflow-y-auto pb-6 space-y-4">
        {listings?.length === 0 ? (
          <div className="text-center py-10 text-muted-foreground">No items reported yet.</div>
        ) : (
          listings?.map((item) => (
            <Card key={item.id} className="p-5 border-l-4" style={{ borderLeftColor: tab === 'lost' ? 'hsl(var(--destructive))' : 'hsl(var(--primary))' }}>
              <div className="flex justify-between items-start mb-2">
                <h3 className="font-bold text-lg">{item.itemName}</h3>
                {item.isDemo && <span className="text-[10px] uppercase tracking-wider bg-accent/20 text-accent-foreground px-2 py-1 rounded-md font-bold">Demo</span>}
              </div>
              <p className="text-sm text-muted-foreground mb-4">{item.description}</p>
              
              <div className="flex items-center text-xs font-medium text-foreground/70 mb-2 gap-1.5 bg-muted/30 w-fit px-2.5 py-1 rounded-md">
                <MapPin className="w-3.5 h-3.5" /> {item.location}
              </div>
              
              <div className="flex justify-between items-center mt-4 pt-4 border-t border-border/50">
                <div className="text-xs text-muted-foreground">
                  By {item.userName} • {format(new Date(item.createdAt), "MMM d")}
                </div>
                <div className="flex gap-2">
                  {item.contactPhone && <a href={`tel:${item.contactPhone}`} className="w-8 h-8 rounded-full bg-primary/10 text-primary flex items-center justify-center"><Phone className="w-4 h-4"/></a>}
                  {item.contactEmail && <a href={`mailto:${item.contactEmail}`} className="w-8 h-8 rounded-full bg-secondary text-secondary-foreground flex items-center justify-center"><Mail className="w-4 h-4"/></a>}
                </div>
              </div>
            </Card>
          ))
        )}
      </div>

      <div className="fixed bottom-24 right-6 z-20 max-w-[400px]">
        <Dialog open={isOpen} onOpenChange={setIsOpen}>
          <DialogTrigger asChild>
            <button className="w-14 h-14 bg-primary text-white rounded-full flex items-center justify-center shadow-lg shadow-primary/30 hover:scale-105 transition-transform active:scale-95">
              <Plus className="w-6 h-6" />
            </button>
          </DialogTrigger>
          <DialogContent className="sm:max-w-[400px] rounded-3xl p-6">
            <DialogHeader>
              <DialogTitle className="text-2xl font-display">Report Item</DialogTitle>
            </DialogHeader>
            {!isGuest ? (
              <ReportForm onSuccess={() => { setIsOpen(false); refetch(); }} />
            ) : (
              <div className="py-6 text-center">
                <p className="mb-4">You need to log in to post to the community.</p>
                <Button onClick={() => window.location.href = "/login"}>Log In</Button>
              </div>
            )}
          </DialogContent>
        </Dialog>
      </div>
    </div>
  );
}

function ReportForm({ onSuccess }: { onSuccess: () => void }) {
  const { register, handleSubmit } = useForm();
  const createMutation = useCreateCommunityListing();
  const { toast } = useToast();

  const onSubmit = async (data: any) => {
    try {
      await createMutation.mutateAsync({ data });
      toast({ description: "Listing created successfully!" });
      onSuccess();
    } catch {
      toast({ description: "Failed to create listing", variant: "destructive" });
    }
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-4 mt-4">
      <select {...register("type")} className="w-full h-12 rounded-xl border-2 border-border/50 bg-card px-4 text-base focus:border-primary outline-none">
        <option value="lost">I Lost Something</option>
        <option value="found">I Found Something</option>
      </select>
      
      <Input {...register("itemName")} placeholder="Item Name (e.g. Keys, Wallet)" required />
      
      <textarea 
        {...register("description")} 
        placeholder="Description & distinctive features..."
        className="w-full h-24 rounded-xl border-2 border-border/50 bg-card px-4 py-3 text-base focus:border-primary focus:ring-4 focus:ring-primary/10 outline-none resize-none"
        required
      />
      
      <Input {...register("location")} placeholder="Location (e.g. Central Park)" required />
      <Input {...register("date")} type="date" required />
      
      <div className="flex gap-2">
        <Input {...register("contactPhone")} placeholder="Phone (Optional)" className="flex-1" />
        <Input {...register("contactEmail")} placeholder="Email (Optional)" type="email" className="flex-1" />
      </div>

      <Button type="submit" className="w-full mt-2" isLoading={createMutation.isPending}>
        Submit Report
      </Button>
    </form>
  );
}
