import { useNavigate, useLocation } from 'react-router';
import { cn } from '@/lib/utils';
import { Brain, GitBranch, User, Home, Menu, X } from 'lucide-react';
import { useState } from 'react';

const navItems = [
  { path: '/', label: 'home', icon: Home },
  { path: '/knowledge', label: 'knowledge', icon: Brain },
  { path: '/graph', label: 'graph', icon: GitBranch },
  { path: '/profile', label: 'profile', icon: User },
] as const;

export function TopBar() {
  const navigate = useNavigate();
  const location = useLocation();
  const [menuOpen, setMenuOpen] = useState(false);

  return (
    <header className="sticky top-0 z-50 border-b border-[#d4d0c8] bg-[#f8f6f0]/95 backdrop-blur supports-[backdrop-filter]:bg-[#f8f6f0]/80">
      <div className="mx-auto flex h-12 max-w-7xl items-center justify-between px-4">
        {/* Logo */}
        <button
          onClick={() => navigate('/')}
          className="flex items-center gap-2 font-mono text-sm font-medium text-[#2a2a2a] hover:text-[#3da44d] transition-colors"
        >
          <span className="text-[#3da44d]">❯</span>
          <span className="tracking-tight">knowledge</span>
          <span className="text-[#d4a017]">/</span>
          <span className="text-[#3da44d]">engine</span>
        </button>

        {/* Desktop nav */}
        <nav className="hidden sm:flex items-center gap-1 font-mono text-xs">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <button
                key={item.path}
                onClick={() => navigate(item.path)}
                className={cn(
                  'flex items-center gap-1.5 px-3 py-1.5 rounded-sm transition-all',
                  isActive
                    ? 'bg-[#e8e6df] text-[#2a2a2a] font-medium'
                    : 'text-[#6b6b6b] hover:text-[#2a2a2a] hover:bg-[#e8e6df]/50'
                )}
              >
                <Icon className="size-3" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </nav>

        {/* Mobile menu toggle */}
        <button
          onClick={() => setMenuOpen(!menuOpen)}
          className="sm:hidden p-1.5 text-[#6b6b6b] hover:text-[#2a2a2a]"
        >
          {menuOpen ? <X className="size-4" /> : <Menu className="size-4" />}
        </button>
      </div>

      {/* Mobile nav */}
      {menuOpen && (
        <div className="sm:hidden border-t border-[#d4d0c8] bg-[#f8f6f0] px-4 py-2 font-mono text-xs">
          {navItems.map((item) => {
            const Icon = item.icon;
            const isActive = location.pathname === item.path;
            return (
              <button
                key={item.path}
                onClick={() => {
                  navigate(item.path);
                  setMenuOpen(false);
                }}
                className={cn(
                  'flex w-full items-center gap-2 px-3 py-2 rounded-sm transition-all',
                  isActive
                    ? 'bg-[#e8e6df] text-[#2a2a2a] font-medium'
                    : 'text-[#6b6b6b] hover:text-[#2a2a2a]'
                )}
              >
                <Icon className="size-3" />
                <span>{item.label}</span>
              </button>
            );
          })}
        </div>
      )}
    </header>
  );
}
