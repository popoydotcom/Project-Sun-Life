import React from 'react';
import { Menu } from 'lucide-react';

interface HeaderProps {
  onMenuClick: () => void;
}

export const Header: React.FC<HeaderProps> = ({ onMenuClick }) => {
  return (
    <header 
      className="bg-white h-[55px] w-full flex items-center justify-between px-4 border-b border-[#cccccc] sticky top-0 z-50 shrink-0"
    >
      {/* Left: Burger Menu Icon */}
      <button 
        onClick={onMenuClick}
        className="p-1 hover:bg-gray-100 rounded-md transition-colors duration-200 focus:outline-none"
        aria-label="Toggle menu"
      >
        <Menu size={24} className="text-gray-700" />
      </button>

      {/* Center: Logo Text */}
      <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 pointer-events-none">
        <h1 className="text-lg font-bold tracking-[0.2em] text-gray-900">
          SUNLIFE
        </h1>
      </div>

      {/* Right placeholder to balance the flex items (invisible) */}
      <div className="w-[32px]"></div>
    </header>
  );
};