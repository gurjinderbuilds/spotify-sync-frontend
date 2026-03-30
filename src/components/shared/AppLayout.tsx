import React from 'react';
import { NavLink } from 'react-router-dom';
import { Home, Radio, User, LayoutGrid } from 'lucide-react';
import { cn } from '@/lib/utils';

const BottomNav = () => {
  const navItems = [
    { icon: Home, label: 'Home', path: '/' },
    { icon: LayoutGrid, label: 'Playlists', path: '/playlists' },
    { icon: Radio, label: 'Channels', path: '/sync' },
    { icon: User, label: 'Profile', path: '/profile' },
  ];

  return (
    <nav className="fixed bottom-0 left-0 right-0 z-50 bg-black/80 backdrop-blur-lg border-t border-white/10 px-6 py-3">
      <ul className="flex justify-between items-center max-w-md mx-auto">
        {navItems.map((item) => (
          <li key={item.path}>
            <NavLink 
              to={item.path}
              className={({ isActive }) => cn(
                "flex flex-col items-center gap-1 transition-colors duration-200",
                isActive ? "text-[#1DB954]" : "text-gray-400 hover:text-white"
              )}
            >
              <item.icon className="w-6 h-6" />
              <span className="text-[10px] font-medium">{item.label}</span>
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
};

export const AppLayout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  return (
    <div className="flex flex-col min-h-screen pb-20 bg-[#121212] text-white">
      <main className="flex-1 w-full max-w-md mx-auto px-4 pt-8">
        {children}
      </main>
      <BottomNav />
    </div>
  );
};
