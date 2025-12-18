
import React from 'react';

interface DataCardProps {
  label: string;
  value: string;
  className?: string;
}

const DataCard: React.FC<DataCardProps> = ({ label, value, className = "" }) => {
  return (
    <div className={`bg-[#1a1d1c] border border-white/5 rounded-2xl p-5 flex flex-col justify-between ${className}`}>
      <span className="text-gray-400 text-sm font-medium mb-1">{label}</span>
      <span className="text-2xl font-bold text-white tracking-tight">{value}</span>
    </div>
  );
};

export default DataCard;
