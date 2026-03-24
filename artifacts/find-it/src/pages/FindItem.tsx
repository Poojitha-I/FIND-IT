import { useState } from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { Smartphone, Key, Wallet, Headphones, Watch, Sparkles, ArrowLeft } from "lucide-react";
import { Button, Input } from "@/components/ui/beautiful-ui";

const presetItems = [
  { id: "phone", name: "Phone", icon: Smartphone, color: "bg-blue-100 text-blue-600" },
  { id: "keys", name: "Keys", icon: Key, color: "bg-orange-100 text-orange-600" },
  { id: "wallet", name: "Wallet", icon: Wallet, color: "bg-amber-100 text-amber-600" },
  { id: "earbuds", name: "Earbuds", icon: Headphones, color: "bg-purple-100 text-purple-600" },
  { id: "watch", name: "Watch", icon: Watch, color: "bg-rose-100 text-rose-600" },
  { id: "custom", name: "Custom Item", icon: Sparkles, color: "bg-primary/20 text-primary" },
];

export default function FindItem() {
  const [, setLocation] = useLocation();
  const [selected, setSelected] = useState<string | null>(null);
  const [customName, setCustomName] = useState("");

  const handleStart = () => {
    const itemName = selected === 'custom' ? customName : presetItems.find(i => i.id === selected)?.name;
    if (itemName) {
      setLocation(`/scan?item=${encodeURIComponent(itemName)}`);
    }
  };

  return (
    <div className="px-6 h-full flex flex-col">
      <header className="flex items-center gap-4 mb-8">
        <button onClick={() => setLocation("/home")} className="p-2 bg-card rounded-full shadow-sm">
          <ArrowLeft className="w-5 h-5" />
        </button>
        <h1 className="text-2xl font-display font-bold">What are you looking for?</h1>
      </header>

      <div className="grid grid-cols-2 gap-4 flex-1">
        {presetItems.map((item, i) => {
          const isSelected = selected === item.id;
          return (
            <motion.button
              key={item.id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: i * 0.05 }}
              onClick={() => setSelected(item.id)}
              className={`p-6 rounded-3xl border-2 flex flex-col items-center justify-center gap-4 transition-all duration-200
                ${isSelected 
                  ? "border-primary bg-primary/5 shadow-md shadow-primary/10 scale-[1.02]" 
                  : "border-border bg-card hover:bg-muted"}`}
            >
              <div className={`w-14 h-14 rounded-2xl flex items-center justify-center ${item.color} ${isSelected ? 'ring-4 ring-primary/20' : ''}`}>
                <item.icon className="w-7 h-7" />
              </div>
              <span className="font-semibold text-foreground">{item.name}</span>
            </motion.button>
          )
        })}
      </div>

      {selected === 'custom' && (
        <motion.div 
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: 'auto' }}
          className="mt-6 mb-2"
        >
          <Input 
            placeholder="Describe your item (e.g. Red Notebook)" 
            value={customName}
            onChange={(e) => setCustomName(e.target.value)}
            className="mb-4"
          />
        </motion.div>
      )}

      <div className="mt-8 mb-4">
        <Button 
          className="w-full" 
          size="lg"
          disabled={!selected || (selected === 'custom' && customName.length < 2)}
          onClick={handleStart}
        >
          Start Scanning
        </Button>
      </div>
    </div>
  );
}
