
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { useStore } from '../context/Store';
import { Zap, Shield } from 'lucide-react';

export const Landing = () => {
  const navigate = useNavigate();
  const { isAuthenticated } = useStore();

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, navigate]);

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden bg-[#050505]">
       {/* Background Effects */}
       <div className="absolute top-[-20%] left-[-20%] w-[80%] h-[80%] bg-zec-gold opacity-[0.04] blur-[150px] rounded-full pointer-events-none animate-pulse-slow"></div>
       <div className="absolute bottom-[-20%] right-[-20%] w-[80%] h-[80%] bg-purple-900 opacity-[0.06] blur-[150px] rounded-full pointer-events-none"></div>
       <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full h-full bg-[url('https://grainy-gradients.vercel.app/noise.svg')] opacity-20 pointer-events-none"></div>

       <div className="relative z-10 text-center w-full max-w-sm flex flex-col h-[80vh] justify-between py-12">
            
            <div className="flex-1 flex flex-col items-center justify-center animate-float">
                <div className="relative mb-8 group">
                    <div className="absolute inset-0 bg-zec-gold blur-2xl opacity-20 group-hover:opacity-40 transition-opacity duration-500"></div>
                    <div className="relative inline-flex items-center justify-center w-24 h-24 rounded-[2rem] bg-gradient-to-br from-[#1a1a1a] to-black border border-white/10 shadow-2xl">
                        <Zap size={48} className="text-zec-gold fill-zec-gold" />
                    </div>
                </div>
                
                <h1 className="text-7xl font-black tracking-tighter text-white mb-4 leading-[0.85]">
                    ZEC<br/>
                    <span className="text-transparent bg-clip-text bg-gradient-to-b from-zec-gold to-yellow-600">ARENA</span>
                </h1>
                
                <div className="flex items-center gap-3 text-xs font-bold tracking-[0.2em] text-gray-500 border border-white/5 px-4 py-2 rounded-full bg-white/5 backdrop-blur-sm">
                    <Shield size={12} />
                    <span>PRIVACY FIRST PVP</span>
                </div>
            </div>

            <div className="space-y-6 w-full">
                <button
                    onClick={() => navigate('/auth')}
                    className="w-full py-6 rounded-2xl bg-white text-black font-black text-xl tracking-wider hover:scale-[1.02] active:scale-[0.98] transition-all shadow-[0_0_50px_rgba(255,255,255,0.15)] group relative overflow-hidden"
                >
                    <span className="relative z-10 flex items-center justify-center gap-2">
                        PLAY ANONYMOUSLY
                    </span>
                    <div className="absolute inset-0 bg-zec-gold transform scale-x-0 group-hover:scale-x-100 transition-transform origin-left duration-300 ease-out"></div>
                </button>
                
                <p className="text-[10px] text-gray-600 font-mono">
                    POWERED BY ZCASH &bull; NO EMAIL REQUIRED
                </p>
            </div>
       </div>
    </div>
  );
};
