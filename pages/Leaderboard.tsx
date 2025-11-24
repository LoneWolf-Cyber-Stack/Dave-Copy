
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import { getHeroImage } from '../context/Store';
import { ChevronLeft, Trophy, Crown, TrendingUp, TrendingDown, Minus } from 'lucide-react';

export const Leaderboard = () => {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState<'SEASON' | 'ALL_TIME'>('SEASON');

  const TOP_PLAYERS = [
    { id: 'p1', name: 'ZecWhale', score: 15420, avatar: 'hero_3', streak: 5, trend: 'up' },
    { id: 'p2', name: 'PixelHunter', score: 12800, avatar: 'hero_7', streak: 3, trend: 'down' },
    { id: 'p3', name: 'AnonGhost', score: 11500, avatar: 'hero_12', streak: 0, trend: 'same' },
    { id: 'p4', name: 'RushKing', score: 9200, avatar: 'hero_5', streak: 2, trend: 'up' },
    { id: 'p5', name: 'Shadow', score: 8800, avatar: 'hero_18', streak: 1, trend: 'down' },
    { id: 'p6', name: 'CryptoNinja', score: 7500, avatar: 'hero_1', streak: 4, trend: 'up' },
    { id: 'p7', name: 'MoonWalker', score: 6200, avatar: 'hero_9', streak: 1, trend: 'down' },
    { id: 'p8', name: 'StarGazer', score: 5900, avatar: 'hero_15', streak: 0, trend: 'same' },
  ];

  return (
    <div className="p-6 pt-8 pb-32 min-h-screen">
      <header className="flex items-center gap-4 mb-8">
           <button onClick={() => navigate('/')} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-white/10 transition-colors">
               <ChevronLeft size={20} />
           </button>
           <div>
               <h1 className="text-2xl font-black text-white">Leaderboard</h1>
               <p className="text-xs text-gray-500 font-bold uppercase tracking-widest">Global Rankings</p>
           </div>
      </header>

      {/* Season Banner */}
      <div className="relative rounded-3xl p-6 overflow-hidden mb-8 shadow-2xl border border-white/10">
          <div className="absolute inset-0 bg-gradient-to-r from-yellow-900/40 via-purple-900/40 to-black backdrop-blur-xl"></div>
          <div className="relative z-10 flex flex-col items-center">
              <h3 className="text-3xl font-black italic tracking-tighter text-white mb-2 text-center drop-shadow-md">SEASON 1</h3>
              <div className="bg-zec-gold text-black text-xs font-black px-4 py-1.5 rounded-full mb-2 shadow-lg shadow-yellow-500/20">$5,000 Prize Pool</div>
              <p className="text-[10px] text-gray-400 uppercase tracking-widest font-bold">Ends in 14 Days</p>
          </div>
      </div>

      {/* Tabs */}
      <div className="flex bg-white/5 p-1 rounded-xl mb-6 border border-white/5">
          <button 
            onClick={() => setActiveTab('SEASON')}
            className={`flex-1 py-3 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${activeTab === 'SEASON' ? 'bg-white text-black shadow-lg' : 'text-gray-500 hover:text-white'}`}
          >
              Current Season
          </button>
          <button 
            onClick={() => setActiveTab('ALL_TIME')}
            className={`flex-1 py-3 rounded-lg text-xs font-bold uppercase tracking-wider transition-all ${activeTab === 'ALL_TIME' ? 'bg-zec-gold text-black shadow-lg' : 'text-gray-500 hover:text-white'}`}
          >
              All Time
          </button>
      </div>

      {/* List */}
      <div className="space-y-4">
           {TOP_PLAYERS.map((player, idx) => (
               <div key={player.id} className="group relative overflow-hidden rounded-2xl bg-white/5 hover:bg-white/10 transition-all border border-white/5 p-3 flex items-center gap-4">
                   <div className="relative shrink-0">
                       <div className={`w-14 h-14 rounded-full p-0.5 ${idx === 0 ? 'bg-gradient-to-b from-yellow-300 to-yellow-600 shadow-[0_0_15px_rgba(234,179,8,0.5)]' : idx === 1 ? 'bg-gradient-to-b from-gray-300 to-gray-500' : idx === 2 ? 'bg-gradient-to-b from-orange-400 to-orange-700' : 'bg-white/10'}`}>
                           <img src={getHeroImage(player.avatar)} alt={player.name} className="w-full h-full rounded-full bg-black object-cover" />
                       </div>
                       <div className={`absolute -bottom-1 -right-1 w-6 h-6 rounded-full flex items-center justify-center text-xs font-black border-2 border-black ${idx === 0 ? 'bg-yellow-400 text-black' : idx === 1 ? 'bg-gray-300 text-black' : idx === 2 ? 'bg-orange-500 text-black' : 'bg-gray-700 text-white'}`}>
                           {idx + 1}
                       </div>
                       {idx === 0 && <div className="absolute -top-3 -right-2 text-yellow-400 drop-shadow-md animate-bounce"><Crown size={20} fill="currentColor" /></div>}
                   </div>
                   
                   <div className="flex-1 min-w-0">
                       <div className="flex justify-between items-center mb-1">
                           <h4 className={`font-bold text-base truncate ${idx === 0 ? 'text-yellow-400' : 'text-white'}`}>{player.name}</h4>
                           <div className="flex items-center gap-1">
                                {player.trend === 'up' && <TrendingUp size={14} className="text-green-500" />}
                                {player.trend === 'down' && <TrendingDown size={14} className="text-red-500" />}
                                {player.trend === 'same' && <Minus size={14} className="text-gray-500" />}
                           </div>
                       </div>
                       <div className="flex justify-between items-center">
                           <span className="text-[10px] text-gray-500 font-bold uppercase tracking-wide bg-black/30 px-2 py-0.5 rounded">Win Streak: {player.streak}</span>
                           <span className="text-sm font-black text-white tracking-wide">{player.score.toLocaleString()} XP</span>
                       </div>
                   </div>
               </div>
           ))}
      </div>
    </div>
  );
};
