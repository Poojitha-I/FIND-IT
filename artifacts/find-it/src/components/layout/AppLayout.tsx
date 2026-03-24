import { ReactNode } from "react";
import { BottomNav } from "./BottomNav";
import { useLocation } from "wouter";

export function AppLayout({ children }: { children: ReactNode }) {
  const [location] = useLocation();
  const hideNavPaths = ["/", "/login", "/signup", "/scan"];
  const shouldHideNav = hideNavPaths.some(p => location === p || (p === "/scan" && location.startsWith("/scan")));

  return (
    <div className="min-h-screen bg-neutral-100 dark:bg-neutral-950 flex justify-center sm:py-8 items-center">
      <div className="w-full h-[100dvh] sm:h-[850px] max-w-[400px] bg-background sm:rounded-[2.5rem] sm:shadow-2xl sm:shadow-primary/20 relative overflow-hidden flex flex-col border sm:border-border/50">
        
        {/* Safe area top padding for mobile feel */}
        <div className="h-8 w-full shrink-0 flex justify-center items-end pb-1 bg-background/80 backdrop-blur-sm absolute top-0 z-50 pointer-events-none">
          <div className="w-1/3 h-1.5 bg-foreground/10 rounded-full"></div>
        </div>

        <main className="flex-1 overflow-y-auto overflow-x-hidden pt-8 pb-24 relative z-10 scroll-smooth">
          {children}
        </main>

        {!shouldHideNav && <BottomNav />}
      </div>
    </div>
  );
}
