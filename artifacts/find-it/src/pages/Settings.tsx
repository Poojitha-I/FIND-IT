import { ArrowLeft, Moon, Bell, Volume2, Globe, Shield, CircleHelp } from "lucide-react";
import { Link } from "wouter";
import { Card } from "@/components/ui/beautiful-ui";
import { Switch } from "@/components/ui/switch";
import { useState } from "react";

export default function Settings() {
  const [darkMode, setDarkMode] = useState(false);
  const [notifications, setNotifications] = useState(true);
  const [sound, setSound] = useState(true);

  const toggleDarkMode = (checked: boolean) => {
    setDarkMode(checked);
    if (checked) {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  };

  const settingGroups = [
    {
      title: "Preferences",
      items: [
        { icon: Moon, label: "Dark Mode", control: <Switch checked={darkMode} onCheckedChange={toggleDarkMode} /> },
        { icon: Bell, label: "Notifications", control: <Switch checked={notifications} onCheckedChange={setNotifications} /> },
        { icon: Volume2, label: "Sound Effects", control: <Switch checked={sound} onCheckedChange={setSound} /> },
        { icon: Globe, label: "Language", control: <span className="text-sm font-medium text-muted-foreground">English</span> },
      ]
    },
    {
      title: "Support & About",
      items: [
        { icon: Shield, label: "Privacy Policy", href: "#" },
        { icon: CircleHelp, label: "Help & FAQ", href: "/help" },
      ]
    }
  ];

  return (
    <div className="px-6 h-full flex flex-col">
      <header className="flex items-center gap-4 mb-8 mt-4">
        <Link href="/home" className="p-2 bg-card rounded-full shadow-sm hover:bg-muted transition-colors">
          <ArrowLeft className="w-5 h-5 text-foreground" />
        </Link>
        <h1 className="text-2xl font-display font-bold">Settings</h1>
      </header>

      <div className="space-y-8 flex-1">
        {settingGroups.map((group, idx) => (
          <div key={idx}>
            <h3 className="font-bold text-sm text-primary tracking-wider uppercase mb-3 ml-2">{group.title}</h3>
            <Card className="p-0 overflow-hidden">
              {group.items.map((item, i) => (
                <div key={i} className={`flex items-center justify-between p-4 ${i !== group.items.length - 1 ? 'border-b border-border/50' : ''}`}>
                  <div className="flex items-center gap-3">
                    <div className="w-8 h-8 rounded-full bg-muted flex items-center justify-center">
                      <item.icon className="w-4 h-4 text-foreground" />
                    </div>
                    <span className="font-medium">{item.label}</span>
                  </div>
                  {item.control ? item.control : (
                     <Link href={item.href || "#"} className="text-sm font-bold text-primary px-3 py-1 bg-primary/10 rounded-full">
                       View
                     </Link>
                  )}
                </div>
              ))}
            </Card>
          </div>
        ))}
      </div>
      
      <div className="py-6 text-center text-xs text-muted-foreground">
        FIND IT App v1.0.0
      </div>
    </div>
  );
}
