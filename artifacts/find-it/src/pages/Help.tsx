import { ArrowLeft, ScanLine, Smartphone, SearchCheck, Mail, Phone, MessageCircle } from "lucide-react";
import { Link } from "wouter";
import { Card } from "@/components/ui/beautiful-ui";

export default function Help() {
  const steps = [
    { icon: Smartphone, title: "Select Item", desc: "Choose what you're looking for or add a custom description." },
    { icon: ScanLine, title: "Start Scanning", desc: "Point your camera at the area where you lost it." },
    { icon: SearchCheck, title: "Follow Guides", desc: "The AI will highlight possible matches and guide your eyes." },
  ];

  return (
    <div className="px-6 h-full flex flex-col">
      <header className="flex items-center gap-4 mb-8 mt-4">
        <Link href="/home" className="p-2 bg-card rounded-full shadow-sm hover:bg-muted transition-colors">
          <ArrowLeft className="w-5 h-5 text-foreground" />
        </Link>
        <h1 className="text-2xl font-display font-bold">Help & Support</h1>
      </header>

      <div className="mb-8 bg-gradient-to-br from-primary to-secondary rounded-3xl p-6 text-white shadow-lg">
        <h2 className="text-xl font-bold mb-1">How to use FIND IT</h2>
        <p className="text-white/80 text-sm">Let the app guide your eyes.</p>
        
        <div className="mt-6 space-y-4">
          {steps.map((step, i) => (
            <div key={i} className="flex gap-4 items-start">
              <div className="w-10 h-10 rounded-full bg-white/20 flex shrink-0 items-center justify-center backdrop-blur-sm">
                <step.icon className="w-5 h-5 text-white" />
              </div>
              <div>
                <h4 className="font-bold text-sm">{step.title}</h4>
                <p className="text-white/70 text-xs mt-0.5 leading-relaxed">{step.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      <h3 className="font-bold text-lg mb-4">Contact Support</h3>
      <div className="space-y-3">
        <Card className="p-4 flex items-center justify-between hover:border-primary cursor-pointer transition-colors">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-blue-100 rounded-full flex items-center justify-center text-blue-600">
              <Mail className="w-5 h-5" />
            </div>
            <div>
              <p className="font-bold text-sm">Email Us</p>
              <p className="text-xs text-muted-foreground">support.findit@gmail.com</p>
            </div>
          </div>
          <a href="mailto:support.findit@gmail.com" className="px-4 py-1.5 bg-muted rounded-full text-xs font-bold">Open</a>
        </Card>

        <Card className="p-4 flex items-center justify-between hover:border-primary cursor-pointer transition-colors">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center text-green-600">
              <Phone className="w-5 h-5" />
            </div>
            <div>
              <p className="font-bold text-sm">Call Us</p>
              <p className="text-xs text-muted-foreground">000 833 3256</p>
            </div>
          </div>
          <a href="tel:0008333256" className="px-4 py-1.5 bg-muted rounded-full text-xs font-bold">Call</a>
        </Card>
        
        <Card className="p-4 flex items-center justify-between hover:border-primary cursor-pointer transition-colors">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-emerald-100 rounded-full flex items-center justify-center text-emerald-600">
              <MessageCircle className="w-5 h-5" />
            </div>
            <div>
              <p className="font-bold text-sm">WhatsApp</p>
              <p className="text-xs text-muted-foreground">000 833 3256</p>
            </div>
          </div>
          <a href="https://wa.me/0008333256" target="_blank" className="px-4 py-1.5 bg-muted rounded-full text-xs font-bold">Chat</a>
        </Card>
      </div>
    </div>
  );
}
