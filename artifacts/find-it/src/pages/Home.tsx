import { Link } from "wouter";
import { motion } from "framer-motion";
import { useAuth } from "@/hooks/use-auth";
import { ScanLine, Search, History, Users, Settings, HelpCircle, Bell } from "lucide-react";
import { Card } from "@/components/ui/beautiful-ui";

export default function Home() {
  const { user, isGuest } = useAuth();
  
  const firstName = user?.name?.split(' ')[0] || (isGuest ? 'Guest' : 'Explorer');

  const menuItems = [
    { title: "Start Scanning", icon: ScanLine, href: "/find", color: "bg-primary text-white", delay: 0.1 },
    { title: "Find My Item", icon: Search, href: "/find", color: "bg-secondary text-secondary-foreground", delay: 0.2 },
    { title: "History", icon: History, href: "/history", color: "bg-orange-100 text-orange-600 dark:bg-orange-900/40 dark:text-orange-400", delay: 0.3 },
    { title: "Community", icon: Users, href: "/community", color: "bg-blue-100 text-blue-600 dark:bg-blue-900/40 dark:text-blue-400", delay: 0.4 },
    { title: "Settings", icon: Settings, href: "/settings", color: "bg-purple-100 text-purple-600 dark:bg-purple-900/40 dark:text-purple-400", delay: 0.5 },
    { title: "Help", icon: HelpCircle, href: "/help", color: "bg-rose-100 text-rose-600 dark:bg-rose-900/40 dark:text-rose-400", delay: 0.6 },
  ];

  return (
    <div className="px-6 h-full flex flex-col">
      <header className="flex justify-between items-center mb-8 mt-2">
        <motion.div initial={{ opacity: 0, x: -20 }} animate={{ opacity: 1, x: 0 }}>
          <p className="text-muted-foreground text-sm font-medium">Welcome back!</p>
          <h1 className="text-3xl font-display font-bold text-foreground">Hi, {firstName} 👋</h1>
        </motion.div>
        
        <motion.div initial={{ opacity: 0, scale: 0.8 }} animate={{ opacity: 1, scale: 1 }}>
          <Link href="/profile" className="block relative">
            <div className="w-12 h-12 rounded-full bg-gradient-to-tr from-primary to-secondary p-0.5 shadow-md">
              <div className="w-full h-full bg-card rounded-full flex items-center justify-center font-bold text-primary">
                {firstName.charAt(0).toUpperCase()}
              </div>
            </div>
            <div className="absolute top-0 right-0 w-3 h-3 bg-accent rounded-full border-2 border-background"></div>
          </Link>
        </motion.div>
      </header>

      <Card className="bg-gradient-to-r from-primary to-primary/80 border-0 text-white mb-8 shadow-xl shadow-primary/20">
        <div className="relative z-10">
          <h2 className="text-xl font-bold mb-2">Don't search harder.<br/>Search smarter.</h2>
          <p className="text-white/80 text-sm mb-4 max-w-[80%]">Let AI guide your eyes and find your misplaced items instantly.</p>
          <Link href="/find">
            <button className="bg-white text-primary px-5 py-2.5 rounded-xl text-sm font-bold shadow-sm hover:scale-105 transition-transform active:scale-95">
              Scan Now
            </button>
          </Link>
        </div>
        <div className="absolute right-[-20px] bottom-[-20px] opacity-20 pointer-events-none">
          <ScanLine className="w-32 h-32" />
        </div>
      </Card>

      <h3 className="font-bold text-lg mb-4 text-foreground">Quick Actions</h3>
      
      <div className="grid grid-cols-2 gap-4 pb-8">
        {menuItems.map((item, idx) => (
          <Link key={item.title} href={item.href}>
            <motion.div 
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: item.delay }}
              className="bg-card rounded-3xl p-5 border border-border/50 shadow-sm hover:shadow-md transition-all active:scale-95 flex flex-col gap-4 h-full"
            >
              <div className={`w-12 h-12 rounded-2xl flex items-center justify-center ${item.color}`}>
                <item.icon className="w-6 h-6" />
              </div>
              <span className="font-semibold text-foreground text-sm leading-tight">{item.title}</span>
            </motion.div>
          </Link>
        ))}
      </div>
    </div>
  );
}
