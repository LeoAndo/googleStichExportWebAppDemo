
import React from 'react';
import { Home, MapPin, FileText, Settings } from 'lucide-react';
import { TabType } from '../types';

interface BottomNavProps {
  activeTab: TabType;
  onTabChange: (tab: TabType) => void;
}

const BottomNav: React.FC<BottomNavProps> = ({ activeTab, onTabChange }) => {
  const tabs = [
    { id: 'home', label: 'ホーム', icon: Home },
    { id: 'resorts', label: 'スキー場', icon: MapPin },
    { id: 'records', label: '記録', icon: FileText },
    { id: 'settings', label: '設定', icon: Settings },
  ] as const;

  return (
    <nav className="fixed bottom-0 left-0 right-0 bg-[#0d0f0e]/80 backdrop-blur-lg border-t border-white/5 px-6 py-4 z-50">
      <div className="max-w-md mx-auto flex justify-between items-center">
        {tabs.map(({ id, label, icon: Icon }) => (
          <button
            key={id}
            onClick={() => onTabChange(id)}
            className={`flex flex-col items-center gap-1 transition-all ${
              activeTab === id ? 'text-white' : 'text-gray-500 hover:text-gray-300'
            }`}
          >
            <Icon size={24} strokeWidth={activeTab === id ? 2.5 : 2} />
            <span className="text-[10px] font-bold">{label}</span>
          </button>
        ))}
      </div>
    </nav>
  );
};

export default BottomNav;
