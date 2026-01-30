import React from 'react';
import { X } from 'lucide-react';

interface SidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

export const Sidebar: React.FC<SidebarProps> = ({ isOpen, onClose }) => {
  return (
    <>
      {/* Backdrop */}
      {isOpen && (
        <div 
          className="absolute inset-0 bg-black/30 z-[60] transition-opacity"
          onClick={onClose}
        />
      )}

      {/* Drawer */}
      <aside 
        className={`absolute top-0 left-0 h-full w-[280px] bg-white z-[70] shadow-xl transform transition-transform duration-300 ease-in-out ${
          isOpen ? 'translate-x-0' : '-translate-x-full'
        }`}
      >
        <div className="flex flex-col h-full">
          {/* Header section matched to 55px */}
          <div className="h-[55px] flex items-center justify-between px-4 border-b border-[#cccccc]">
            <span className="font-semibold text-gray-800">Menu</span>
            <button onClick={onClose} className="p-1 hover:bg-gray-100 rounded-full">
              <X size={20} className="text-gray-500" />
            </button>
          </div>
          
          <nav className="flex-1 p-4 space-y-4">
            <div className="text-gray-400 text-sm uppercase tracking-wider font-bold mb-4">Navigation</div>
            <ul className="space-y-2">
              <li>
                <a href="#" className="block py-2 px-3 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors">Home</a>
              </li>
              <li>
                <a href="#" className="block py-2 px-3 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors">Policies</a>
              </li>
              <li>
                <a href="#" className="block py-2 px-3 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors">Claims</a>
              </li>
              <li>
                <a href="#" className="block py-2 px-3 rounded-lg text-gray-700 hover:bg-gray-100 transition-colors">Profile</a>
              </li>
            </ul>
          </nav>
          
          <div className="p-4 border-t border-gray-100">
            <button className="w-full py-2 bg-yellow-500 hover:bg-yellow-600 text-white font-semibold rounded-lg shadow-sm transition-colors">
              Contact Agent
            </button>
          </div>
        </div>
      </aside>
    </>
  );
};