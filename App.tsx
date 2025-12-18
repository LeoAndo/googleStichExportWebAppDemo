
import React, { useState, useEffect } from 'react';
import Header from './components/Header';
import DataCard from './components/DataCard';
import HistoryChart from './components/HistoryChart';
import BottomNav from './components/BottomNav';
import { MOCK_STATS, RESORT_MAP_URL } from './constants';
import { TabType } from './types';
import { analyzePerformance } from './services/geminiService';
import { Sparkles } from 'lucide-react';

const App: React.FC = () => {
  const [activeTab, setActiveTab] = useState<TabType>('home');
  const [aiAnalysis, setAiAnalysis] = useState<string | null>(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const handleAiAnalysis = async () => {
    setIsAnalyzing(true);
    const result = await analyzePerformance(MOCK_STATS);
    setAiAnalysis(result);
    setIsAnalyzing(false);
  };

  // Initial analysis on mount
  useEffect(() => {
    handleAiAnalysis();
  }, []);

  return (
    <div className="min-h-screen pb-24 max-w-lg mx-auto bg-[#0d0f0e]">
      <Header />
      
      <main className="px-5 space-y-8 animate-in fade-in duration-700">
        
        {/* Resort Map Section */}
        <section className="mt-2">
          <div className="relative w-full h-48 rounded-2xl overflow-hidden border border-white/5">
            <img 
              src={RESORT_MAP_URL} 
              alt="Ski Map" 
              className="w-full h-full object-cover opacity-80"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/40 to-transparent" />
            
            {/* Map Markers Overlay Simulating UI */}
            <div className="absolute inset-0 flex items-center justify-center">
              <div className="bg-green-500/20 p-2 rounded-full border border-green-500/50 backdrop-blur-sm animate-pulse">
                <div className="w-3 h-3 bg-green-500 rounded-full shadow-[0_0_10px_#22c55e]" />
              </div>
            </div>
          </div>
        </section>

        {/* Ski Data Grid */}
        <section>
          <h2 className="text-xl font-bold mb-4 text-white">スキーデータ</h2>
          <div className="grid grid-cols-2 gap-4">
            <DataCard label="滑走距離" value={MOCK_STATS.distance} />
            <DataCard label="滑走時間" value={MOCK_STATS.time} />
            <DataCard label="最高速度" value={MOCK_STATS.maxSpeed} className="col-span-2" />
          </div>
        </section>

        {/* AI Performance Insight (Bonus Feature) */}
        <section>
          <div className="bg-gradient-to-r from-green-500/10 to-emerald-500/10 border border-green-500/20 rounded-2xl p-5 relative overflow-hidden">
            <div className="flex items-center gap-2 mb-2 text-green-400">
              <Sparkles size={16} />
              <span className="text-xs font-bold uppercase tracking-wider">AI パフォーマンス分析</span>
            </div>
            {isAnalyzing ? (
              <div className="flex gap-2 items-center">
                <div className="w-2 h-2 bg-green-400 rounded-full animate-bounce" />
                <div className="w-2 h-2 bg-green-400 rounded-full animate-bounce [animation-delay:-.3s]" />
                <div className="w-2 h-2 bg-green-400 rounded-full animate-bounce [animation-delay:-.5s]" />
              </div>
            ) : (
              <p className="text-sm text-gray-200 leading-relaxed italic">
                "{aiAnalysis}"
              </p>
            )}
            <div className="absolute top-0 right-0 p-4 opacity-5">
              <Sparkles size={80} />
            </div>
          </div>
        </section>

        {/* Ski History Section */}
        <section>
          <h2 className="text-xl font-bold mb-4 text-white">スキー履歴</h2>
          <HistoryChart 
            weeklyDistance={MOCK_STATS.weeklyDistance} 
            growth={MOCK_STATS.growth} 
          />
        </section>

      </main>

      <BottomNav activeTab={activeTab} onTabChange={setActiveTab} />
    </div>
  );
};

export default App;
