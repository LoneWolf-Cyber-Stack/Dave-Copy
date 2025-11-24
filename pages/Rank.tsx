
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Trophy, Loader2, RefreshCw, CheckCircle, XCircle } from 'lucide-react';
import { useStore } from '../context/Store';

export const Rank = () => {
  const navigate = useNavigate();
  const { user } = useStore();

  return (
    <div className="p-6 pt-8 pb-32 min-h-screen">
      <header className="flex items-center gap-4 mb-8">
           <button onClick={() => navigate('/profile')} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-white/10 transition-colors">
               <ChevronLeft size={20} />
           </button>
           <div>
               <h1 className="text-2xl font-black text-white">My Career</h1>
               <p className="text-xs text-gray-500 font-bold uppercase tracking-widest">Stats & Performance</p>
           </div>
      </header>

      <div className="flex flex-col items-center mb-10">
            <div className="w-32 h-32 rounded-full bg-gradient-to-br from-orange-400 to-yellow-700 flex items-center justify-center mb-4 shadow-[0_0_50px_rgba(234,179,8,0.2)] relative">
                <div className="absolute inset-0 bg-white/20 blur-xl rounded-full"></div>
                <Trophy size={64} className="text-white drop-shadow-md relative z-10" />
            </div>
            <h2 className="text-4xl font-black text-white mb-1">Bronze II</h2>
            <p className="text-xs text-gray-500 uppercase tracking-widest font-bold">Current Rank Tier</p>
      </div>

      <div className="grid grid-cols-2 gap-4 mb-8">
            <div className="bg-white/5 p-6 rounded-3xl border border-white/5 flex flex-col items-center justify-center relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-20 h-20 bg-zec-gold/10 rounded-full blur-2xl -mr-10 -mt-10"></div>
                <Loader2 className="text-zec-gold mb-2" size={24} />
                <span className="text-3xl font-black text-white">1,250</span>
                <span className="text-[10px] text-gray-400 uppercase font-bold tracking-wider">Total XP</span>
            </div>
            <div className="bg-white/5 p-6 rounded-3xl border border-white/5 flex flex-col items-center justify-center relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-20 h-20 bg-blue-500/10 rounded-full blur-2xl -mr-10 -mt-10"></div>
                <RefreshCw className="text-blue-400 mb-2" size={24} />
                <span className="text-3xl font-black text-white">42</span>
                <span className="text-[10px] text-gray-400 uppercase font-bold tracking-wider">Games Played</span>
            </div>
            <div className="bg-white/5 p-6 rounded-3xl border border-white/5 flex flex-col items-center justify-center relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-20 h-20 bg-green-500/10 rounded-full blur-2xl -mr-10 -mt-10"></div>
                <CheckCircle className="text-green-400 mb-2" size={24} />
                <span className="text-3xl font-black text-white">28</span>
                <span className="text-[10px] text-gray-400 uppercase font-bold tracking-wider">Wins</span>
            </div>
                <div className="bg-white/5 p-6 rounded-3xl border border-white/5 flex flex-col items-center justify-center relative overflow-hidden group">
                <div className="absolute top-0 right-0 w-20 h-20 bg-red-500/10 rounded-full blur-2xl -mr-10 -mt-10"></div>
                <XCircle className="text-red-400 mb-2" size={24} />
                <span className="text-3xl font-black text-white">14</span>
                <span className="text-[10px] text-gray-400 uppercase font-bold tracking-wider">Losses</span>
            </div>
      </div>
      
      <div className="glass-panel p-6 rounded-3xl">
          <h3 className="text-sm font-bold text-white mb-4 uppercase tracking-wider">Season Progress</h3>
          <div className="relative pt-1">
              <div className="flex mb-2 items-center justify-between">
                  <div className="text-right">
                      <span className="text-xs font-semibold inline-block text-zec-gold">
                          75%
                      </span>
                  </div>
              </div>
              <div className="overflow-hidden h-2 mb-4 text-xs flex rounded bg-white/10">
                  <div style={{ width: "75%" }} className="shadow-none flex flex-col text-center whitespace-nowrap text-white justify-center bg-zec-gold"></div>
              </div>
              <p className="text-xs text-gray-400">250 XP to Silver I</p>
          </div>
      </div>
    </div>
  );
};
