import { useState } from "react";
import { format } from "date-fns";
import { motion, AnimatePresence } from "framer-motion";
import { Trash2, Image as ImageIcon, MapPin } from "lucide-react";
import { Button, Card } from "@/components/ui/beautiful-ui";
import { useGetHistory, useDeleteHistoryEntry, useClearHistory } from "@workspace/api-client-react";
import { useAuth } from "@/hooks/use-auth";
import { useToast } from "@/hooks/use-toast";

export default function History() {
  const { isGuest } = useAuth();
  const { data: history, isLoading, refetch } = useGetHistory({ query: { enabled: !isGuest } });
  const deleteMutation = useDeleteHistoryEntry();
  const clearMutation = useClearHistory();
  const { toast } = useToast();

  const handleDelete = async (id: number) => {
    try {
      await deleteMutation.mutateAsync({ id });
      refetch();
      toast({ description: "Entry deleted" });
    } catch (e) {
      toast({ description: "Failed to delete", variant: "destructive" });
    }
  };

  const handleClear = async () => {
    try {
      await clearMutation.mutateAsync();
      refetch();
      toast({ description: "History cleared" });
    } catch (e) {
      toast({ description: "Failed to clear history", variant: "destructive" });
    }
  };

  if (isGuest) {
    return (
      <div className="px-6 py-10 h-full flex flex-col items-center justify-center text-center">
        <img src={`${import.meta.env.BASE_URL}images/empty-history.png`} alt="Empty" className="w-48 h-48 object-contain mb-6 opacity-80" />
        <h2 className="text-2xl font-bold mb-2">Login Required</h2>
        <p className="text-muted-foreground mb-6">Create an account to save and view your scan history across devices.</p>
        <Button onClick={() => window.location.href = "/signup"}>Create Account</Button>
      </div>
    );
  }

  return (
    <div className="px-6 h-full flex flex-col">
      <header className="flex justify-between items-center mb-6">
        <h1 className="text-3xl font-display font-bold text-foreground mt-4">Scan History</h1>
        {history && history.length > 0 && (
          <button onClick={handleClear} className="text-sm font-medium text-destructive mt-4 hover:underline">
            Clear All
          </button>
        )}
      </header>

      {isLoading ? (
        <div className="flex justify-center py-20"><div className="w-8 h-8 border-4 border-primary border-t-transparent rounded-full animate-spin"></div></div>
      ) : !history || history.length === 0 ? (
        <div className="flex-1 flex flex-col items-center justify-center text-center pb-20">
          <img src={`${import.meta.env.BASE_URL}images/empty-history.png`} alt="Empty" className="w-48 h-48 object-contain mb-6" />
          <h3 className="text-xl font-bold mb-2 text-foreground">No scans yet</h3>
          <p className="text-muted-foreground max-w-[80%]">Your successful item finds will appear here.</p>
        </div>
      ) : (
        <div className="space-y-4 pb-10">
          <AnimatePresence>
            {history.map((item, i) => (
              <motion.div
                key={item.id}
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, x: -50 }}
                transition={{ delay: i * 0.05 }}
              >
                <Card className="p-4 flex gap-4 items-center bg-card/80">
                  <div className="w-16 h-16 rounded-xl bg-muted flex shrink-0 items-center justify-center overflow-hidden">
                    {item.imageData ? (
                      <img src={item.imageData} alt={item.itemName} className="w-full h-full object-cover" />
                    ) : (
                      <ImageIcon className="w-6 h-6 text-muted-foreground/50" />
                    )}
                  </div>
                  
                  <div className="flex-1 min-w-0">
                    <div className="flex justify-between items-start">
                      <h3 className="font-bold text-foreground truncate pr-2">{item.itemName}</h3>
                      <span className={`text-xs font-bold px-2 py-0.5 rounded-full ${item.status.includes('found') ? 'bg-primary/10 text-primary' : 'bg-accent/10 text-accent-foreground'}`}>
                        {item.confidenceScore}%
                      </span>
                    </div>
                    <div className="text-xs text-muted-foreground mt-1 flex items-center gap-1">
                      {format(new Date(item.scannedAt), "MMM d, h:mm a")}
                    </div>
                  </div>

                  <button 
                    onClick={() => handleDelete(item.id)}
                    className="p-2 text-muted-foreground hover:text-destructive hover:bg-destructive/10 rounded-full transition-colors"
                  >
                    <Trash2 className="w-5 h-5" />
                  </button>
                </Card>
              </motion.div>
            ))}
          </AnimatePresence>
        </div>
      )}
    </div>
  );
}
