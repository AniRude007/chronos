import { Link } from "wouter";
import { ChevronRight, Home } from "lucide-react";
import { format } from "date-fns";

interface BreadcrumbProps {
  year?: string;
  month?: string;
  day?: string;
  hour?: string;
}

export function Breadcrumbs({ year, month, day, hour }: BreadcrumbProps) {
  const parts = [];

  if (year) parts.push({ label: year, href: `/year` }); // Year view shows current year by default or specific if needed
  if (year && month) {
    const monthName = format(new Date(parseInt(year), parseInt(month) - 1), 'MMMM');
    parts.push({ label: monthName.toUpperCase(), href: `/month/${year}/${month}` });
  }
  if (year && month && day) parts.push({ label: `DAY_${day}`, href: `/day/${year}/${month}/${day}` });
  
  return (
    <nav className="flex items-center text-sm font-mono mb-8 text-muted-foreground">
      <Link href="/" className="hover:text-primary transition-colors flex items-center gap-1">
        <Home className="w-4 h-4" />
        <span className="hidden sm:inline">ROOT</span>
      </Link>
      
      {parts.map((part, index) => (
        <div key={index} className="flex items-center">
          <ChevronRight className="w-4 h-4 mx-2 text-muted-foreground/50" />
          <Link 
            href={part.href}
            className={`hover:text-primary transition-colors uppercase ${index === parts.length - 1 && !hour ? 'text-primary font-bold text-shadow-glow' : ''}`}
          >
            {part.label}
          </Link>
        </div>
      ))}
      
      {hour && (
         <div className="flex items-center">
          <ChevronRight className="w-4 h-4 mx-2 text-muted-foreground/50" />
          <span className="text-primary font-bold text-shadow-glow">{hour}:00</span>
        </div>
      )}
    </nav>
  );
}
