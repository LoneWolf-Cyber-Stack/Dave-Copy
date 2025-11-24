
import { useState, FormEvent, useEffect } from 'react';
import { useStore } from '../context/Store';
import { useNavigate } from 'react-router-dom';
import { ShieldCheck, Eye, EyeOff, Lock, ChevronLeft } from 'lucide-react';

export const Auth = () => {
  const { signup, login, isAuthenticated } = useStore();
  const navigate = useNavigate();
  const [isLogin, setIsLogin] = useState(false);
  const [loading, setLoading] = useState(false);
  
  // Form states
  const [playerId, setPlayerId] = useState('');
  const [password, setPassword] = useState('');
  const [showPwd, setShowPwd] = useState(false);
  const [error, setError] = useState('');

  useEffect(() => {
    if (isAuthenticated) {
      navigate('/');
    }
  }, [isAuthenticated, navigate]);

  const handleSubmit = async (e: FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    
    try {
      if (isLogin) {
        const success = await login(playerId, password);
        if (!success) setError('Invalid ID/Username or Password');
      } else {
        if (password.length < 6) {
            setError('Password must be at least 6 characters');
            setLoading(false);
            return;
        }
        await signup(password);
      }
    } catch (e) {
      setError('Something went wrong');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 relative bg-[#050505]">
      <button 
        onClick={() => navigate('/landing')} 
        className="absolute top-8 left-6 text-gray-500 hover:text-white transition-colors"
      >
        <ChevronLeft size={24} />
      </button>

      <div className="w-full max-w-sm">
        <div className="text-center mb-10">
          <h1 className="text-3xl font-black tracking-tighter text-white">
            {isLogin ? 'WELCOME BACK' : 'CREATE IDENTITY'}
          </h1>
          <p className="text-gray-500 mt-2 text-xs uppercase tracking-widest">
            {isLogin ? 'Enter The Arena' : 'Secure & Anonymous'}
          </p>
        </div>

        <div className="glass-panel p-8 rounded-3xl shadow-2xl relative overflow-hidden">
          {/* Decorative glow line */}
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-zec-gold to-transparent opacity-50"></div>

          <div className="flex gap-4 mb-8">
            <button 
              onClick={() => { setIsLogin(false); setError(''); }}
              className={`flex-1 pb-2 text-sm font-bold tracking-wide transition-colors border-b-2 ${!isLogin ? 'border-zec-gold text-white' : 'border-transparent text-gray-600 hover:text-gray-400'}`}
            >
              SIGN UP
            </button>
            <button 
              onClick={() => { setIsLogin(true); setError(''); }}
              className={`flex-1 pb-2 text-sm font-bold tracking-wide transition-colors border-b-2 ${isLogin ? 'border-zec-gold text-white' : 'border-transparent text-gray-600 hover:text-gray-400'}`}
            >
              LOGIN
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            {isLogin && (
              <div className="relative group">
                <ShieldCheck className="absolute left-4 top-3.5 text-gray-500 group-focus-within:text-zec-gold transition-colors" size={18} />
                <input 
                  type="text" 
                  placeholder="Player ID or Username"
                  value={playerId}
                  onChange={(e) => setPlayerId(e.target.value)}
                  className="w-full bg-black/40 border border-white/10 rounded-xl py-3 pl-12 pr-4 text-white placeholder-gray-600 focus:outline-none focus:border-zec-gold focus:ring-1 focus:ring-zec-gold transition-all"
                />
              </div>
            )}

            <div className="relative group">
              <Lock className="absolute left-4 top-3.5 text-gray-500 group-focus-within:text-zec-gold transition-colors" size={18} />
              <input 
                type={showPwd ? "text" : "password"} 
                placeholder={isLogin ? "Password" : "Create Password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="w-full bg-black/40 border border-white/10 rounded-xl py-3 pl-12 pr-12 text-white placeholder-gray-600 focus:outline-none focus:border-zec-gold focus:ring-1 focus:ring-zec-gold transition-all"
              />
              <button 
                type="button"
                onClick={() => setShowPwd(!showPwd)}
                className="absolute right-4 top-3.5 text-gray-500 hover:text-white transition-colors"
              >
                {showPwd ? <EyeOff size={18}/> : <Eye size={18}/>}
              </button>
            </div>

            {error && <div className="text-red-400 text-xs text-center font-medium bg-red-900/20 py-2 rounded-lg border border-red-500/20 animate-in fade-in">{error}</div>}

            <button 
              type="submit"
              disabled={loading}
              className="w-full bg-zec-gold text-black font-bold py-4 rounded-xl mt-2 hover:bg-yellow-400 hover:scale-[1.02] active:scale-[0.98] transition-all shadow-[0_0_20px_rgba(244,183,40,0.3)] disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? (
                <span className="flex items-center justify-center gap-2">
                  <span className="w-2 h-2 bg-black rounded-full animate-bounce"></span>
                  <span className="w-2 h-2 bg-black rounded-full animate-bounce delay-75"></span>
                  <span className="w-2 h-2 bg-black rounded-full animate-bounce delay-150"></span>
                </span>
              ) : (
                isLogin ? 'ENTER ARENA' : 'CREATE ID & PLAY'
              )}
            </button>
          </form>
          
          {!isLogin && (
            <p className="text-[10px] text-gray-500 text-center mt-6 leading-relaxed">
              By creating an ID, you agree that lost passwords can only be recovered via a support penalty.
            </p>
          )}
        </div>
      </div>
    </div>
  );
};
