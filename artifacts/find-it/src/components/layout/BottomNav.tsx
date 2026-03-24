import { Link, useLocation } from "wouter";
import { Home, ScanLine, History, Users, User as UserIcon } from "lucide-react";
import { cn } from "@/lib/utils";

export function BottomNav() {
  const [location] = useLocation();

  const navItems = [
    { icon: Home, label: "Home", href: "/home" },
    { icon: ScanLine, label: "Scan", href: "/find" },
    { icon: History, label: "History", href: "/history" },
    { icon: Users, label: "Community", href: "/community" },
    { icon: UserIcon, label: "Profile", href: "/profile" },
  ];

  return (
    <div className="absolute bottom-0 left-0 right-0 z-50 px-4 pb-6 pt-2 pointer-events-none">
      <div className="glass mx-auto flex max-w-sm items-center justify-around rounded-3xl px-2 py-3 shadow-2xl shadow-primary/10 pointer-events-auto">
        {navItems.map((item) => {
          const isActive = location === item.href || (location.startsWith('/scan') && item.href === '/find');
          return (
            <Link key={item.href} href={item.href} className="relative flex flex-col items-center gap-1 p-2 w-16 group outline-none">
              <div className={cn(
                "flex h-10 w-10 items-center justify-center rounded-2xl transition-all duration-300",
                isActive ? "bg-primary text-primary-foreground shadow-md shadow-primary/25 scale-110" : "text-muted-foreground group-hover:bg-primary/10 group-hover:text-primary"
              )}>
                <item.icon className="h-5 w-5" strokeWidth={isActive ? 2.5 : 2} />
              </div>
              <span className={cn(
                "text-[10px] font-medium transition-all duration-300",
                isActive ? "text-primary opacity-100" : "text-muted-foreground opacity-70 group-hover:opacity-100"
              )}>
                {item.label}
              </span>
              {isActive && (
                <div className="absolute -bottom-1 h-1 w-1 rounded-full bg-primary" />
              )}
            </Link>
          );
        })}
      </div>
    </div>
  );
}
