import { Home, Apple, TrendingUp, Dumbbell } from 'lucide-react';
import { Button } from './ui/button';

interface NavigationProps {
  currentPage: string;
  onPageChange: (page: string) => void;
}

export function Navigation({ currentPage, onPageChange }: NavigationProps) {
  const navItems = [
    { id: 'dashboard', label: 'Dashboard', icon: Home },
    { id: 'diet', label: 'Diet Tracker', icon: Apple },
    { id: 'progress', label: 'Progress', icon: TrendingUp },
    { id: 'exercises', label: 'Exercises', icon: Dumbbell },
  ];

  return (
    <nav className="bg-card border-r border-border p-4 min-h-screen w-64">
      <div className="space-y-2">
        {navItems.map((item) => {
          const Icon = item.icon;
          return (
            <Button
              key={item.id}
              variant={currentPage === item.id ? "default" : "ghost"}
              className={`w-full justify-start gap-3 ${
                currentPage === item.id 
                  ? 'bg-primary text-primary-foreground hover:bg-primary/90' 
                  : 'hover:bg-accent hover:text-accent-foreground'
              }`}
              onClick={() => onPageChange(item.id)}
            >
              <Icon className="w-5 h-5" />
              {item.label}
            </Button>
          );
        })}
      </div>
    </nav>
  );
}