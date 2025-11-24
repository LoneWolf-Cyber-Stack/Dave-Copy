
import { ReactNode } from 'react';
import { useLocation, useNavigate } from 'react-router-dom';
import { Swords, Wallet, User } from 'lucide-react';

export const Layout = ({ children }: { children?: ReactNode }) => {
  const navigate = useNavigate();
  const location = useLocation();
  
  const navItems = [
    { path: '/', icon: Swords, label: 'Arena' },
    { path: '/wallet', icon: Wallet, label: 'Wallet' },
    { path: '/profile', icon: User, label: 'Profile' },
  ];

  const isGameScreen = location.pathname.includes('/play/');

  return (
    <div className="min-h-screen bg-[#050505] text-white pb-32 relative overflow-hidden selection:bg-zec-gold selection:text-black">
      {/* Background Ambient Glow */}
      <div className="fixed top-[-10%] left-[-10%] w-[50%] h-[50%] bg-zec-gold opacity-[0.03] blur-[120px] rounded-full pointer-events-none"></div>
      <div className="fixed bottom-[-10%] right-[-10%] w-[50%] h-[50%] bg-zec-gold opacity-[0.03] blur-[120px] rounded-full pointer-events-none"></div>

      <main className="relative z-10 max-w-md mx-auto min-h-screen">
        {children}
      </main>

      {/* Bottom Navigation - Hidden during active gameplay */}
      {!isGameScreen && (
        <nav className="fixed bottom-0 left-0 w-full z-50 px-4 pb-6 pt-2 bg-gradient-to-t from-black via-black to-transparent">
          <div className="max-w-md mx-auto glass-panel rounded-2xl flex justify-between items-center p-2 border border-white/10 shadow-2xl shadow-black">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <button
                  key={item.path}
                  onClick={() => navigate(item.path)}
                  className={`flex flex-col items-center justify-center w-full py-2 rounded-xl transition-all duration-300 ${
                    isActive ? 'text-zec-gold bg-white/5' : 'text-gray-500 hover:text-gray-300'
                  }`}
                >
                  <item.icon size={24} className={isActive ? 'drop-shadow-[0_0_8px_rgba(244,183,40,0.5)]' : ''} />
                  <span className="text-[10px] mt-1 font-medium tracking-wide">{item.label}</span>
                </button>
              );
            })}
          </div>
        </nav>
      )}
    </div>
  );
};
