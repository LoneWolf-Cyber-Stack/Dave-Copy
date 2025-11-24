
import { useStore, getHeroImage } from '../context/Store';
import { Zap, Shield, Trophy, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

export const Home = () => {
  const { user } = useStore();

  return (
    <div className="p-6 pt-8">
      <header className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-gray-400 text-xs uppercase tracking-widest font-semibold">Welcome back</h2>
          <h1 className="text-2xl font-bold text-white">
            {user?.username || `Agent ${user?.playerId}`}
          </h1>
        </div>
        <div className="w-10 h-10 rounded-full bg-gradient-to-br from-zec-gold to-orange-600 p-[2px]">
          <div className="w-full h-full rounded-full bg-black overflow-hidden flex items-center justify-center">
            <img 
                src={getHeroImage(user?.avatarId || 'hero_1')} 
                alt="Profile" 
                className="w-full h-full object-cover" 
            />
          </div>
        </div>
      </header>

      <div className="space-y-6">
        {/* Hero Card */}
        <div className="glass-panel p-6 rounded-3xl border border-zec-gold/20 relative overflow-hidden group">
            <div className="absolute -right-10 -top-10 w-40 h-40 bg-zec-gold/10 rounded-full blur-3xl group-hover:bg-zec-gold/20 transition-all"></div>
            
            <div className="relative z-10">
                <h3 className="text-3xl font-black italic text-white mb-1">PVP MODE</h3>
                <p className="text-zec-gold font-medium mb-4">Stake ZEC. Win Big.</p>
                <Link to="/games" className="inline-flex items-center gap-2 bg-white text-black px-5 py-2.5 rounded-full font-bold text-sm hover:bg-zec-gold transition-colors">
                    Play Now <ArrowRight size={16} />
                </Link>
            </div>
        </div>

        {/* Info Cards Grid */}
        <div className="grid grid-cols-2 gap-4">
            <div className="glass p-4 rounded-2xl border border-white/5 hover:border-zec-gold/30 transition-colors">
                <Zap className="text-zec-gold mb-3" size={24} />
                <h4 className="font-bold text-sm mb-1">Fast Payouts</h4>
                <p className="text-[10px] text-gray-400">90% of the pot goes to the winner instantly.</p>
            </div>
            <div className="glass p-4 rounded-2xl border border-white/5 hover:border-zec-gold/30 transition-colors">
                <Shield className="text-zec-gold mb-3" size={24} />
                <h4 className="font-bold text-sm mb-1">Privacy First</h4>
                <p className="text-[10px] text-gray-400">No email needed. Just your Player ID.</p>
            </div>
        </div>

        <div className="glass p-5 rounded-2xl border border-white/5">
            <div className="flex items-center gap-3 mb-3">
                <Trophy className="text-yellow-500" size={20} />
                <h3 className="font-bold">How to Earn</h3>
            </div>
            <ol className="list-decimal list-inside text-xs text-gray-400 space-y-2 pl-1">
                <li>Deposit ZEC to your wallet</li>
                <li>Verify your account to unlock PvP</li>
                <li>Join a Picture Rush or Match room</li>
                <li>Beat your opponent to take the pot</li>
            </ol>
        </div>
      </div>
    </div>
  );
};