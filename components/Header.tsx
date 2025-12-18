
import React from 'react';
import { Menu } from 'lucide-react';

const Header: React.FC = () => {
  return (
    <header className="flex items-center justify-between px-6 py-4 sticky top-0 bg-[#0d0f0e] z-50">
      <button className="text-white hover:opacity-70 transition-opacity">
        <Menu size={24} />
      </button>
      <h1 className="text-lg font-bold text-white tracking-wide">
        スキーダッシュボード
      </h1>
      <div className="w-6" /> {/* Spacer for centering */}
    </header>
  );
};

export default Header;
