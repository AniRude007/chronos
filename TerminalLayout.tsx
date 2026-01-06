import { ReactNode } from "react";
import { Link, useLocation } from "wouter";
import { Terminal, Calendar, Clock, Settings, ChevronRight, LogOut } from "lucide-react";
import { cn } from "@/lib/utils";
import { auth } from "@/lib/firebase";
import { signOut } from "firebase/auth";
import { useAuth } from "@/lib/auth";

interface TerminalLayoutProps {
  children: ReactNode;
}

export function TerminalLayout({ children }: TerminalLayoutProps) {
  const [location] = useLocation();
  const { user } = useAuth();

  const navItems = [
    { href: "/", label: "DASHBOARD", icon: Terminal },
    { href: "/year", label: "ARCHIVE", icon: Calendar },
    { href: "/settings", label: "SYSTEM", icon: Settings },
  ];

  const handleLogout = async () => {
    await signOut(auth);
  };

  return (
    <div className="min-h-screen bg-background text-foreground flex flex-col font-mono selection:bg-primary selection:text-background">
      {/* Top Status Bar */}
      <header className="border-b border-border bg-background/95 backdrop-blur sticky top-0 z-50 h-14 flex items-center justify-between px-4 lg:px-8">
        <div className="flex items-center gap-2">
          <div className="w-3 h-3 bg-primary animate-pulse rounded-full" />
          <span className="text-sm font-bold tracking-widest text-shadow-glow">META_JOURNAL_V1.0</span>
        </div>
        <div className="flex items-center gap-6">
          <div className="text-xs text-muted-foreground hidden sm:block">
            STATUS: ONLINE | ENCRYPTION: FIREBASE | <Clock className="inline w-3 h-3 mb-0.5" /> {new Date().toLocaleTimeString()}
          </div>
          {user && (
            <button 
              onClick={handleLogout}
              className="text-xs text-muted-foreground hover:text-destructive flex items-center gap-1 transition-colors uppercase tracking-widest"
            >
              <LogOut className="w-3 h-3" />
              Disconnect
            </button>
          )}
        </div>
      </header>

      <div className="flex flex-1">
        {/* Sidebar Navigation */}
        <aside className="hidden md:flex w-64 border-r border-border flex-col p-6 gap-8 fixed h-[calc(100vh-3.5rem)] top-14 bg-background/50">
          <nav className="flex flex-col gap-2">
            <div className="text-xs text-muted-foreground mb-4 uppercase tracking-widest border-b border-border pb-2">Navigation</div>
            {navItems.map((item) => (
              <Link key={item.href} href={item.href} className={cn(
                "flex items-center gap-3 p-3 text-sm transition-all duration-200 border border-transparent hover:border-primary/20 hover:bg-primary/5 group",
                location === item.href ? "border-primary bg-primary/10 text-primary text-shadow-glow" : "text-muted-foreground hover:text-primary"
              )}>
                <item.icon className="w-4 h-4" />
                <span className="tracking-wide">{item.label}</span>
                {location === item.href && <ChevronRight className="ml-auto w-4 h-4 animate-pulse" />}
              </Link>
            ))}
          </nav>

          <div className="mt-auto">
            <div className="border border-border p-4 bg-black/20 text-xs text-muted-foreground font-mono">
              <div className="mb-2 text-primary">SYSTEM_LOGS:</div>
              <div className="opacity-70">&gt; Interface initialized</div>
              <div className="opacity-70">&gt; Memory: 64KB OK</div>
              <div className="opacity-70">&gt; Link established</div>
              <div className="opacity-100 animate-pulse text-accent">&gt; Awaiting input_</div>
            </div>
          </div>
        </aside>

        {/* Mobile Nav Trigger (Simple replacement for sidebar on mobile) */}
        <nav className="md:hidden fixed bottom-0 left-0 right-0 bg-background border-t border-border z-50 flex justify-around p-2">
           {navItems.map((item) => (
              <Link key={item.href} href={item.href} className={cn(
                "flex flex-col items-center justify-center p-2 text-xs transition-colors",
                location === item.href ? "text-primary" : "text-muted-foreground"
              )}>
                <item.icon className="w-5 h-5 mb-1" />
                {item.label}
              </Link>
            ))}
        </nav>

        {/* Main Content Area */}
        <main className="flex-1 md:ml-64 p-4 md:p-8 lg:p-12 mb-16 md:mb-0">
          <div className="max-w-5xl mx-auto crt-flicker">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}
