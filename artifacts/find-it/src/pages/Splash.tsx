import { useEffect } from "react";
import { useLocation } from "wouter";
import { motion } from "framer-motion";
import { useAuth } from "@/hooks/use-auth";

export default function Splash() {
  const [, setLocation] = useLocation();
  const { user, isGuest, isLoading } = useAuth();

  useEffect(() => {
    if (isLoading) return;
    
    const timer = setTimeout(() => {
      if (user || isGuest) {
        setLocation("/home");
      } else {
        setLocation("/login");
      }
    }, 2500);

    return () => clearTimeout(timer);
  }, [user, isGuest, isLoading, setLocation]);

  return (
    <div className="h-full w-full relative flex flex-col items-center justify-center overflow-hidden">
      <img 
        src={`${import.meta.env.BASE_URL}images/splash-bg.png`} 
        alt="Background" 
        className="absolute inset-0 w-full h-full object-cover opacity-80"
      />
      <div className="absolute inset-0 bg-gradient-to-b from-primary/40 to-primary/90 mix-blend-multiply" />
      
      <motion.div 
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ duration: 0.8, ease: "easeOut" }}
        className="relative z-10 flex flex-col items-center"
      >
        <div className="w-32 h-32 bg-white/10 backdrop-blur-xl rounded-4xl p-6 shadow-2xl border border-white/20 mb-8 flex items-center justify-center">
          <img 
            src={`${import.meta.env.BASE_URL}images/logo.png`} 
            alt="FIND IT Logo" 
            className="w-full h-full object-contain filter drop-shadow-lg"
          />
        </div>
        
        <h1 className="font-display text-5xl font-black text-white tracking-tight mb-3 drop-shadow-md">
          FIND IT
        </h1>
        <p className="text-secondary/90 font-medium text-lg tracking-wide">
          Find what's right in front of you.
        </p>
      </motion.div>
      
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-16 z-10"
      >
        <div className="w-6 h-6 border-2 border-white/30 border-t-white rounded-full animate-spin" />
      </motion.div>
    </div>
  );
}
