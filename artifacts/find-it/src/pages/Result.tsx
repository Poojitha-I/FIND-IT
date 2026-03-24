import { useEffect, useState } from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { CheckCircle2, Home, Save, RotateCcw } from "lucide-react";
import { Button, Card } from "@/components/ui/beautiful-ui";
import { useCreateHistoryEntry } from "@workspace/api-client-react";
import { useToast } from "@/hooks/use-toast";
import { useAuth } from "@/hooks/use-auth";

export default function Result() {
  const [, setLocation] = useLocation();
  const { toast } = useToast();
  const { isGuest } = useAuth();
  const saveMutation = useCreateHistoryEntry();
  const [result, setResult] = useState<any>(null);

  useEffect(() => {
    const data = sessionStorage.getItem("lastScanResult");
    if (data) {
      setResult(JSON.parse(data));
    } else {
      setLocation("/home");
    }
  }, [setLocation]);

  if (!result) return null;

  const isFound = result.status === 'found' || result.status === 'found_in_clutter';

  const handleSave = async () => {
    if (isGuest) {
      toast({ title: "Saved Locally", description: "Login to sync history across devices." });
      return;
    }
    
    try {
      await saveMutation.mutateAsync({
        data: {
          itemName: result.itemName,
          status: result.status,
          confidenceScore: result.confidenceScore,
        }
      });
      toast({ title: "Saved to History", description: "You can view this in your history tab." });
    } catch (error) {
      toast({ title: "Failed to save", variant: "destructive" });
    }
  };

  return (
    <div className="h-full px-6 flex flex-col justify-center py-10">
      <motion.div 
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="w-full max-w-sm mx-auto"
      >
        <Card className="overflow-hidden p-0 border-0 shadow-2xl">
          <div className="relative h-64 w-full bg-muted">
            {/* landing page hero desk messy snapshot */}
            <img 
              src="https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800&q=80" 
              alt="Scan snapshot" 
              className="w-full h-full object-cover"
            />
            {isFound && (
              <div className="absolute inset-0 flex items-center justify-center">
                <motion.div 
                  initial={{ scale: 0 }}
                  animate={{ scale: 1 }}
                  transition={{ type: "spring", delay: 0.5 }}
                  className="w-24 h-24 border-4 border-primary rounded-xl flex items-center justify-center bg-primary/20 backdrop-blur-sm"
                >
                  <CheckCircle2 className="w-10 h-10 text-primary drop-shadow-md" />
                </motion.div>
              </div>
            )}
          </div>
          
          <div className="p-6 bg-card text-center relative">
            <div className="absolute -top-8 left-1/2 -translate-x-1/2 w-16 h-16 bg-card rounded-full flex items-center justify-center shadow-lg">
              <span className="text-2xl font-black text-primary">{result.confidenceScore}%</span>
            </div>
            
            <h2 className="text-2xl font-display font-bold mt-6">{result.itemName}</h2>
            
            <p className={`mt-2 font-medium ${isFound ? 'text-primary' : 'text-accent'}`}>
              {isFound ? "Item Successfully Located!" : "Item partially matched or not found."}
            </p>

            <div className="w-full h-3 bg-muted rounded-full mt-6 overflow-hidden">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${result.confidenceScore}%` }}
                transition={{ duration: 1, delay: 0.2 }}
                className={`h-full ${isFound ? 'bg-primary' : 'bg-accent'}`}
              />
            </div>
          </div>
        </Card>

        <div className="mt-8 flex flex-col gap-3">
          <Button onClick={handleSave} isLoading={saveMutation.isPending} className="w-full" icon={<Save className="w-5 h-5 mr-2" />}>
            <Save className="w-5 h-5" /> Save Result
          </Button>
          <div className="flex gap-3">
            <Button variant="secondary" className="flex-1" onClick={() => setLocation("/find")}>
              <RotateCcw className="w-5 h-5" /> Scan Again
            </Button>
            <Button variant="outline" className="flex-1" onClick={() => setLocation("/home")}>
              <Home className="w-5 h-5" /> Home
            </Button>
          </div>
        </div>
      </motion.div>
    </div>
  );
}
