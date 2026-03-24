import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { motion, AnimatePresence } from "framer-motion";
import { ArrowLeft, Zap, Focus, Camera, AlertCircle } from "lucide-react";
import { Button } from "@/components/ui/beautiful-ui";

const detectionStates = [
  { status: "look_around", msg: "Look around this area", color: "text-blue-400", border: "border-blue-400" },
  { status: "possible_match", msg: "Possible match — check closely", color: "text-accent", border: "border-accent" },
  { status: "found_in_clutter", msg: "Item found in clutter — focus here", color: "text-orange-500", border: "border-orange-500" },
  { status: "found", msg: "Item found!", color: "text-primary", border: "border-primary" },
];

export default function Scanning() {
  const [location, setLocation] = useLocation();
  const searchParams = new URLSearchParams(window.location.search);
  const itemName = searchParams.get("item") || "Item";

  const [phase, setPhase] = useState(0);
  const [confidence, setConfidence] = useState(0);
  const [isPaused, setIsPaused] = useState(false);

  useEffect(() => {
    if (isPaused) return;

    let interval: NodeJS.Timeout;
    
    if (phase < 3) {
      // Simulate progression of scanning
      interval = setInterval(() => {
        setPhase(p => p + 1);
        setConfidence(c => Math.min(c + Math.floor(Math.random() * 20 + 10), 98));
      }, 2000);
    } else {
      setConfidence(94); // Final confidence
    }

    return () => clearInterval(interval);
  }, [phase, isPaused]);

  const currentState = detectionStates[phase];

  const handleCapture = () => {
    // Generate mock result data
    const resultData = {
      itemName,
      status: currentState.status,
      confidenceScore: confidence,
    };
    sessionStorage.setItem("lastScanResult", JSON.stringify(resultData));
    setLocation("/result");
  };

  return (
    <div className="h-full w-full bg-black relative flex flex-col overflow-hidden sm:rounded-[2.5rem]">
      {/* Fake Camera Feed Background */}
      {/* landing page hero scenic messy room desk */}
      <img 
        src="https://images.unsplash.com/photo-1513694203232-719a280e022f?w=800&q=80&blur=2" 
        alt="Camera feed" 
        className="absolute inset-0 w-full h-full object-cover opacity-60"
      />

      {/* Header Controls */}
      <div className="relative z-10 flex justify-between items-center p-6 pt-12">
        <button onClick={() => setLocation("/find")} className="p-3 bg-black/40 backdrop-blur-md rounded-full text-white hover:bg-black/60 transition">
          <ArrowLeft className="w-6 h-6" />
        </button>
        <div className="bg-black/40 backdrop-blur-md px-4 py-2 rounded-full flex items-center gap-2 text-white font-medium text-sm">
          <Focus className="w-4 h-4 text-primary" />
          Finding: {itemName}
        </div>
        <button className="p-3 bg-black/40 backdrop-blur-md rounded-full text-white hover:bg-black/60 transition">
          <Zap className="w-6 h-6" />
        </button>
      </div>

      {/* Viewfinder / Bounding Box */}
      <div className="flex-1 relative flex items-center justify-center p-8">
        {/* Scanning Line Animation */}
        <motion.div 
          animate={isPaused ? {} : { y: ["-100%", "100%"] }}
          transition={{ repeat: Infinity, duration: 2, ease: "linear" }}
          className="absolute w-full h-1 bg-primary/80 shadow-[0_0_15px_rgba(46,125,50,0.8)] z-20 left-0"
          style={{ top: '50%' }}
        />

        <AnimatePresence mode="popLayout">
          <motion.div 
            key={phase}
            initial={{ opacity: 0, scale: 1.1 }}
            animate={{ opacity: 1, scale: 1 }}
            className={`w-full aspect-square border-4 ${currentState.border} rounded-3xl relative transition-colors duration-500`}
          >
            {/* Corners */}
            <div className={`absolute -top-1 -left-1 w-8 h-8 border-t-4 border-l-4 ${currentState.border} rounded-tl-3xl`} />
            <div className={`absolute -top-1 -right-1 w-8 h-8 border-t-4 border-r-4 ${currentState.border} rounded-tr-3xl`} />
            <div className={`absolute -bottom-1 -left-1 w-8 h-8 border-b-4 border-l-4 ${currentState.border} rounded-bl-3xl`} />
            <div className={`absolute -bottom-1 -right-1 w-8 h-8 border-b-4 border-r-4 ${currentState.border} rounded-br-3xl`} />
            
            {phase > 0 && (
              <motion.div 
                initial={{ opacity: 0 }} animate={{ opacity: 1 }}
                className="absolute -top-12 left-1/2 -translate-x-1/2 bg-black/70 backdrop-blur-md px-3 py-1 rounded-full text-white text-xs font-bold whitespace-nowrap flex items-center gap-1"
              >
                Confidence: <span className={currentState.color}>{confidence}%</span>
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Status & Bottom Controls */}
      <div className="relative z-10 p-6 pb-10 bg-gradient-to-t from-black/90 via-black/50 to-transparent">
        <AnimatePresence mode="wait">
          <motion.div 
            key={currentState.msg}
            initial={{ y: 20, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            exit={{ y: -20, opacity: 0 }}
            className="text-center mb-8"
          >
            <div className={`inline-flex items-center gap-2 ${currentState.color} bg-white/10 px-4 py-2 rounded-full backdrop-blur-md font-medium`}>
              {phase === 3 ? <Sparkles className="w-5 h-5" /> : <AlertCircle className="w-5 h-5" />}
              {currentState.msg}
            </div>
          </motion.div>
        </AnimatePresence>

        <div className="flex justify-center items-center gap-8">
          <button 
            onClick={() => setIsPaused(!isPaused)} 
            className="text-white bg-white/10 rounded-full w-14 h-14 flex items-center justify-center backdrop-blur-md"
          >
            {isPaused ? "▶" : "⏸"}
          </button>
          
          <button 
            onClick={handleCapture}
            className="w-20 h-20 bg-white rounded-full p-1.5 focus:outline-none hover:scale-105 active:scale-95 transition-transform shadow-[0_0_30px_rgba(255,255,255,0.3)]"
          >
            <div className="w-full h-full border-4 border-black rounded-full" />
          </button>

          <div className="w-14" /> {/* Spacer to balance flex */}
        </div>
      </div>
    </div>
  );
}

// Just adding Sparkles icon as I used it above
function Sparkles(props: any) {
  return <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinelinejoin="round" {...props}><path d="m12 3-1.912 5.813a2 2 0 0 1-1.275 1.275L3 12l5.813 1.912a2 2 0 0 1 1.275 1.275L12 21l1.912-5.813a2 2 0 0 1 1.275-1.275L21 12l-5.813-1.912a2 2 0 0 1-1.275-1.275L12 3Z"/></svg>
}
