
import React from 'react';
import { User } from '../types';
import { Bell, Menu, Search, User as UserIcon } from 'lucide-react';

interface HeaderProps {
  user: User;
  toggleMobileMenu: () => void;
  alertCount: number;
}

const Header: React.FC<HeaderProps> = ({ user, toggleMobileMenu, alertCount }) => {
  return (
    <header className="h-16 flex items-center justify-between px-6 bg-slate-950 border-b border-slate-800 sticky top-0 z-40">
      <div className="flex items-center gap-4">
        <button 
          onClick={toggleMobileMenu}
          className="md:hidden text-slate-400 hover:text-white"
        >
          <Menu className="w-6 h-6" />
        </button>
        <div className="hidden sm:flex items-center gap-2 bg-slate-900 px-3 py-1.5 rounded-lg border border-slate-800">
          <Search className="w-4 h-4 text-slate-500" />
          <input 
            type="text" 
            placeholder="Search guards or logs..." 
            className="bg-transparent border-none outline-none text-sm text-slate-300 w-48 lg:w-64"
          />
        </div>
      </div>

      <div className="flex items-center gap-4 lg:gap-6">
        <div className="relative">
          <button className="p-2 text-slate-400 hover:text-white bg-slate-900 rounded-lg border border-slate-800 transition-colors">
            <Bell className="w-5 h-5" />
          </button>
          {alertCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-600 text-white text-[10px] font-bold px-1.5 py-0.5 rounded-full border-2 border-slate-950">
              {alertCount}
            </span>
          )}
        </div>

        <div className="h-8 w-px bg-slate-800 mx-1"></div>

        <div className="flex items-center gap-3">
          <div className="hidden sm:block text-right">
            <p className="text-sm font-semibold text-slate-200">{user.name}</p>
            <p className="text-xs text-slate-500 uppercase tracking-widest">{user.role}</p>
          </div>
          <img 
            src={user.avatar} 
            alt={user.name} 
            className="w-10 h-10 rounded-full border-2 border-blue-600/30"
          />
        </div>
      </div>
    </header>
  );
};

export default Header;
