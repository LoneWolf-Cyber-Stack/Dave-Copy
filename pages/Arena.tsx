
import { useState, useEffect } from 'react';
import { useStore, getHeroImage } from '../context/Store';
import { GameType } from '../types';
import { useNavigate } from 'react-router-dom';
import { Timer, Brain, Trophy, Lock, Copy, AlertCircle, CheckCircle, XCircle, RefreshCw, Loader2, Shield, Zap, Crown, ChevronRight, Calendar, LogIn } from 'lucide-react';

export const Arena = () => {
  const { user, createGame, verifyAccount } = useStore();
  const navigate = useNavigate();
  const [viewMode, setViewMode] = useState<'SOLO' | 'PVP'>('PVP');
  
  // Hero Carousel State
  const [currentHeroIndex, setCurrentHeroIndex] = useState(0);

  const heroCards = [
    {
        title: "SEASON 1: GENESIS",
        subtitle: "Climb the ranks. Claim the throne.",
        gradient: "from-purple-900 via-indigo-950 to-black",
        border: "border-purple-500/20",
        icon: <Crown size={32} className="text-purple-400" />,
        accent: "text-purple-400"
    },
    {
        title: "INSTANT PAYOUTS",
        subtitle: "Win huge. Withdraw in seconds.",
        gradient: "from-emerald-900 via-green-950 to-black",
        border: "border-emerald-500/20",
        icon: <Zap size={32} className="text-emerald-400" />,
        accent: "text-emerald-400"
    },
    {
        title: "PRIVACY CORE",
        subtitle: "Untraceable wins. 100% Anonymous.",
        gradient: "from-zinc-800 via-zinc-900 to-black",
        border: "border-white/10",
        icon: <Shield size={32} className="text-gray-400" />,
        accent: "text-gray-400"
    }
  ];

  const TOP_PLAYERS = [
    { id: 'p1', name: 'ZecWhale', score: 15420, avatar: 'hero_3', streak: 5, trend: 'up' },
    { id: 'p2', name: 'PixelHunter', score: 12800, avatar: 'hero_7', streak: 3, trend: 'down' },
    { id: 'p3', name: 'AnonGhost', score: 11500, avatar: 'hero_12', streak: 0, trend: 'same' },
  ];

  useEffect(() => {
    const interval = setInterval(() => {
        setCurrentHeroIndex((prev) => (prev + 1) % heroCards.length);
    }, 5000); 
    return () => clearInterval(interval);
  }, []);
  
  const [showVerifyModal, setShowVerifyModal] = useState(false);
  const [verifyStatus, setVerifyStatus] = useState<'IDLE' | 'INPUT' | 'VERIFYING' | 'SUCCESS' | 'ERROR'>('IDLE');
  const [txId, setTxId] = useState('');
  
  const VERIFY_ADDRESS = "t1ZtQLewyqFaedUiGEJSVMWqyKQyjEkXrSE";

  const handleSoloPlay = (type: GameType) => {
      createGame(type, 0, 1);
      if (type === GameType.PICTURE_MATCH) navigate('/play/match');
      else navigate('/play/rush');
  };

  const handleEnterLobby = (type: GameType) => {
      // Navigate to the full page Lobby Browser
      navigate(`/lobby/${type}`);
  };

  const openVerifyModal = () => {
      setShowVerifyModal(true);
      setVerifyStatus('IDLE');
      setTxId('');
  };

  const handleCopy = () => {
    navigator.clipboard.writeText(VERIFY_ADDRESS);
    alert("Address copied!");
  };

  const handleVerifyPayment = async () => {
      if (!txId.trim()) {
          alert("Please enter a Transaction ID");
          return;
      }
      setVerifyStatus('VERIFYING');
      try {
          const success = await verifyAccount(txId);
          if (success) {
              setVerifyStatus('SUCCESS');
          } else {
              setVerifyStatus('ERROR');
          }
      } catch (e) {
          setVerifyStatus('ERROR');
      }
  };

  const handleCloseVerify = () => {
      setShowVerifyModal(false);
      setVerifyStatus('IDLE');
      setTxId('');
  };

  const GameCard = ({ type, title, desc, icon: Icon, color, disabled }: any) => (
    <div className={`glass-panel rounded-3xl overflow-hidden group relative transition-all duration-300 ${disabled ? 'pointer-events-none' : 'hover:shadow-[0_0_30px_rgba(244,183,40,0.15)]'}`}>
        <div className={`absolute top-0 left-0 w-full h-1 bg-${color}-500`}></div>
        <div className="p-6 relative z-10">
            <div className="flex justify-between items-start mb-4">
                <div className={`p-3 rounded-xl bg-${color}-500/10 text-${color}-500`}>
                    <Icon size={32} />
                </div>
                <span className="text-[10px] font-bold uppercase tracking-wider bg-white/5 text-gray-400 px-2 py-1 rounded border border-white/5">
                    {viewMode === 'SOLO' ? 'Free Play' : 'Staked Match'}
                </span>
            </div>
            <h3 className="text-2xl font-black text-white mb-1">{title}</h3>
            <p className="text-gray-400 text-xs mb-6 h-8">{desc}</p>
            
            <button 
                onClick={() => viewMode === 'SOLO' ? handleSoloPlay(type) : handleEnterLobby(type)}
                disabled={disabled}
                className={`w-full py-4 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 ${
                    viewMode === 'PVP' 
                    ? `bg-${color}-500 text-black hover:bg-${color}-400 shadow-lg` 
                    : 'bg-white/10 text-white hover:bg-white/20'
                }`}
            >
                {viewMode === 'PVP' ? (
                    <>
                        <LogIn size={16} /> Enter Game
                    </>
                ) : (
                    <>
                         Practice Now
                    </>
                )}
            </button>
        </div>
    </div>
  );

  return (
    <div className="p-6 pt-8 pb-32">
      {/* Header with Hero Avatar */}
      <header className="flex justify-between items-center mb-8">
        <div>
          <h2 className="text-gray-400 text-xs uppercase tracking-widest font-semibold">Welcome back</h2>
          <h1 className="text-2xl font-bold text-white">
            {user?.username || `Agent ${user?.playerId?.slice(0,6)}`}
          </h1>
        </div>
        <div onClick={() => navigate('/profile')} className="cursor-pointer group">
             <div className="w-14 h-14 rounded-full bg-gradient-to-br from-zec-gold to-orange-600 p-[2px] shadow-[0_0_20px_rgba(244,183,40,0.4)] group-hover:scale-110 transition-transform duration-300">
                <div className="w-full h-full rounded-full bg-black overflow-hidden flex items-center justify-center relative">
                    <img
                        src={getHeroImage(user?.avatarId || 'hero_1')}
                        alt="Profile"
                        className="w-full h-full object-cover"
                    />
                    <div className="absolute inset-0 bg-white/10 opacity-0 group-hover:opacity-100 transition-opacity"></div>
                </div>
             </div>
        </div>
      </header>

      {/* Hero Cards Carousel */}
      <div className="relative w-full h-48 rounded-[2rem] overflow-hidden mb-8 shadow-[0_10px_40px_-10px_rgba(0,0,0,0.5)] border border-white/5 group bg-[#080808]">
        {heroCards.map((card, idx) => {
            const isActive = idx === currentHeroIndex;
            return (
                <div 
                    key={idx}
                    className={`absolute inset-0 w-full h-full overflow-hidden transition-opacity duration-1000 ${isActive ? 'opacity-100 z-10' : 'opacity-0 z-0'}`}
                >
                    <div className={`absolute inset-0 bg-gradient-to-br ${card.gradient} transition-transform duration-[2000ms] ease-out ${isActive ? 'scale-100' : 'scale-110'}`}></div>
                    <div className={`absolute top-0 right-0 w-64 h-64 bg-white/5 rounded-full blur-3xl transition-transform duration-[2000ms] ease-out ${isActive ? 'translate-x-1/2 -translate-y-1/2' : 'translate-x-full -translate-y-full'}`}></div>
                    <div className="relative z-10 h-full flex flex-col justify-center p-8">
                        <div className={`mb-4 w-14 h-14 bg-white/5 rounded-2xl flex items-center justify-center backdrop-blur-md border ${card.border} shadow-lg transition-all duration-700 delay-100 ease-out ${isActive ? 'translate-y-0 opacity-100 rotate-0 scale-100' : 'translate-y-8 opacity-0 -rotate-12 scale-90'}`}>
                            {card.icon}
                        </div>
                        <h2 className={`text-4xl font-black italic tracking-tighter text-white mb-2 drop-shadow-md transition-all duration-700 delay-200 ease-out ${isActive ? 'translate-x-0 opacity-100 blur-0' : '-translate-x-12 opacity-0 blur-sm'}`}>
                            {card.title}
                        </h2>
                        <div className={`transition-all duration-700 delay-300 ease-out ${isActive ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'}`}>
                            <p className={`text-xs font-bold uppercase tracking-widest ${card.accent} inline-block border-b border-white/10 pb-1`}>
                                {card.subtitle}
                            </p>
                        </div>
                    </div>
                </div>
            );
        })}
        <div className="absolute bottom-5 right-6 flex gap-1.5 z-20">
            {heroCards.map((_, idx) => (
                <button 
                    key={idx} 
                    onClick={() => setCurrentHeroIndex(idx)}
                    className={`h-1.5 rounded-full transition-all duration-500 ease-out ${currentHeroIndex === idx ? 'bg-white w-6' : 'bg-white/20 w-1.5 hover:bg-white/40'}`}
                />
            ))}
        </div>
      </div>

      {/* LEADERBOARD CARD */}
      <div 
        onClick={() => navigate('/leaderboard')} 
        className="relative rounded-3xl p-6 overflow-hidden cursor-pointer group mb-8 shadow-2xl shadow-black transform transition-all hover:scale-[1.01]"
      >
        <div className="absolute inset-0 bg-gradient-to-r from-yellow-900/40 via-purple-900/40 to-black backdrop-blur-xl border border-white/10 group-hover:border-zec-gold/30 transition-colors"></div>
        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/5 to-transparent -translate-x-full group-hover:animate-[shimmer_2s_infinite]"></div>

        <div className="relative z-10">
            <div className="flex justify-between items-start mb-6">
                 <div className="flex items-center gap-2">
                    <span className="flex items-center gap-1.5 bg-red-500/10 text-red-400 text-[10px] font-black uppercase px-2.5 py-1 rounded-lg border border-red-500/20 shadow-[0_0_10px_rgba(239,68,68,0.2)]">
                        <span className="relative flex h-2 w-2">
                          <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                          <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                        </span>
                        LIVE
                    </span>
                    <span className="text-gray-400 text-[10px] font-bold uppercase tracking-widest border border-white/10 px-2 py-1 rounded-lg bg-black/30">Season 1</span>
                </div>
                <Trophy className="text-zec-gold drop-shadow-[0_0_15px_rgba(244,183,40,0.6)] animate-pulse-slow" size={32} />
            </div>

            <h3 className="text-4xl font-black text-transparent bg-clip-text bg-gradient-to-r from-white via-zec-gold to-white tracking-tighter mb-1 drop-shadow-sm">
                LEADERBOARD
            </h3>
            
            <div className="flex items-center gap-2 mb-8">
                 <span className="text-xs text-gray-300 font-bold uppercase tracking-wide">Competing for</span>
                 <span className="bg-zec-gold text-black text-xs font-black px-2 py-0.5 rounded shadow-lg shadow-yellow-500/20">$5,000 USD</span>
            </div>

             <div className="flex items-center justify-between">
                <div className="flex items-center pl-3">
                    {TOP_PLAYERS.slice(0, 3).map((p, i) => (
                        <div key={p.id} className="w-12 h-12 rounded-full border-2 border-[#111] -ml-3 first:ml-0 relative shadow-lg transition-transform group-hover:translate-x-1 group-hover:scale-110" style={{ zIndex: 3-i }}>
                            <img src={getHeroImage(p.avatar)} className="w-full h-full rounded-full object-cover bg-black" alt={p.name} />
                             {i === 0 && <div className="absolute -top-2 -right-1 text-yellow-400 drop-shadow-md"><Crown size={14} fill="currentColor" /></div>}
                        </div>
                    ))}
                    <div className="w-12 h-12 rounded-full border-2 border-[#111] bg-gray-800 flex items-center justify-center text-xs font-bold text-white -ml-3 z-0 shadow-lg">
                        +99
                    </div>
                </div>

                <div className="flex items-center gap-1 text-xs font-bold text-white bg-white/10 px-3 py-1.5 rounded-full group-hover:bg-zec-gold group-hover:text-black transition-all">
                    View <ChevronRight size={14} />
                </div>
            </div>
        </div>
      </div>

      {/* EVENTS CARD */}
      <div 
        onClick={() => navigate('/events')} 
        className="relative rounded-3xl p-6 overflow-hidden mb-8 shadow-xl border border-white/5 bg-[#0a0a0a] group hover:border-white/10 transition-colors cursor-pointer"
      >
            <div className="flex justify-between items-start mb-4">
                 <div className="bg-white/5 text-gray-400 px-3 py-1 rounded-lg text-[10px] font-bold uppercase tracking-wider border border-white/5 flex items-center gap-2">
                    <span className="w-1.5 h-1.5 rounded-full bg-gray-500"></span> Offline
                 </div>
                 <Calendar className="text-gray-600 group-hover:text-gray-400 transition-colors" size={24} />
             </div>
             <h3 className="text-2xl font-black text-gray-500 mb-1 group-hover:text-gray-300 transition-colors">GLOBAL EVENTS</h3>
             <p className="text-xs text-gray-600 group-hover:text-gray-500 transition-colors">No active tournaments. Check back later.</p>
      </div>

      {/* Mode Switcher */}
      <div className="flex bg-white/5 p-1 rounded-2xl mb-8 border border-white/5">
          <button 
            onClick={() => setViewMode('SOLO')}
            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${viewMode === 'SOLO' ? 'bg-white text-black shadow-lg' : 'text-gray-500 hover:text-white'}`}
          >
              <Brain size={16} /> Solo Mode
          </button>
          <button 
            onClick={() => setViewMode('PVP')}
            className={`flex-1 flex items-center justify-center gap-2 py-3 rounded-xl text-xs font-bold uppercase tracking-wider transition-all ${viewMode === 'PVP' ? 'bg-zec-gold text-black shadow-lg' : 'text-gray-500 hover:text-white'}`}
          >
              <Trophy size={16} /> PvP Mode
          </button>
      </div>

      <h1 className="text-2xl font-bold mb-2">
          {viewMode === 'SOLO' ? 'Training Grounds' : 'The Arena'}
      </h1>
      <p className="text-gray-500 text-sm mb-8">
          {viewMode === 'SOLO' 
            ? 'Practice your skills without risking ZEC.' 
            : 'Compete against others. Winner takes 90%.'}
      </p>

      {/* Game Content */}
      {viewMode === 'PVP' && !user?.isVerified ? (
          <div className="relative rounded-3xl overflow-hidden border border-white/10 min-h-[500px]">
             <div className="absolute inset-0 p-6 space-y-6 opacity-20 blur-sm grayscale pointer-events-none select-none">
                <GameCard type={GameType.PICTURE_RUSH} title="Picture Rush" desc="Guess the word." icon={Timer} color="yellow" disabled={true} />
                <GameCard type={GameType.PICTURE_MATCH} title="Picture Match" desc="Find pairs." icon={Brain} color="blue" disabled={true} />
             </div>
             <div className="absolute inset-0 z-10 flex flex-col items-center justify-center p-6 bg-black/60 backdrop-blur-md">
                <div className="w-24 h-24 rounded-full bg-white/5 flex items-center justify-center mb-6 border border-white/10 shadow-2xl relative group">
                    <div className="absolute inset-0 bg-zec-gold/20 rounded-full animate-pulse"></div>
                    <Lock size={48} className="text-zec-gold relative z-10" />
                </div>
                <h2 className="text-3xl font-black text-white mb-2 text-center tracking-tight">PvP MODE LOCKED</h2>
                <p className="text-gray-400 text-center max-w-xs mb-8 text-sm leading-relaxed">
                    You must verify your identity to enter The Arena, create staked matches, and earn ZEC.
                </p>
                <button onClick={openVerifyModal} className="bg-zec-gold text-black font-black py-4 px-12 rounded-xl hover:scale-105 transition-transform shadow-[0_0_30px_rgba(244,183,40,0.4)] uppercase tracking-widest">
                    Verify Account
                </button>
             </div>
          </div>
      ) : (
        <div className="space-y-6">
            <GameCard type={GameType.PICTURE_RUSH} title="Picture Rush" desc="Guess the word associated with the image before time runs out." icon={Timer} color="yellow" />
            <GameCard type={GameType.PICTURE_MATCH} title="Picture Match" desc="Find matching pairs in a 5x5 grid. Memory and speed are key." icon={Brain} color="blue" />
        </div>
      )}

      {/* Verification Payment Modal (For Account Verification) */}
      {showVerifyModal && (
            <div className="fixed inset-0 z-[100] flex items-start justify-center pt-20 sm:pt-24 bg-black/90 backdrop-blur-md p-4 animate-in fade-in duration-200">
                <div className="bg-[#111] w-full max-w-sm rounded-3xl border border-white/10 relative flex flex-col max-h-[80vh] shadow-2xl shadow-black">
                    
                    {verifyStatus !== 'SUCCESS' && (
                        <button onClick={handleCloseVerify} className="absolute top-4 right-4 text-gray-500 hover:text-white z-10">
                            <XCircle size={24} />
                        </button>
                    )}

                    <div className="overflow-y-auto p-6 pb-48 custom-scrollbar">
                        {verifyStatus === 'IDLE' && (
                            <>
                                <h3 className="text-xl font-bold mb-2 text-center">Verify Account</h3>
                                <p className="text-xs text-gray-400 text-center mb-6">Complete this one-time payment to unlock full access.</p>
                                <div className="bg-zec-gold/10 border border-zec-gold/20 p-4 rounded-xl mb-6 flex items-center justify-between">
                                    <span className="text-gray-300 text-sm font-bold">Fee Amount</span>
                                    <span className="text-zec-gold text-xl font-black">0.2 ZEC</span>
                                </div>
                                <div className="mb-6">
                                    <label className="text-[10px] uppercase tracking-wider text-gray-500 font-bold mb-2 block">Send to this address:</label>
                                    <div className="bg-black p-3 rounded-xl flex items-center justify-between gap-2 border border-white/10">
                                        <code className="text-[10px] text-gray-300 break-all font-mono leading-relaxed">{VERIFY_ADDRESS}</code>
                                        <button onClick={handleCopy} className="text-zec-gold hover:text-white p-2 hover:bg-white/5 rounded-lg transition-colors shrink-0">
                                            <Copy size={16}/>
                                        </button>
                                    </div>
                                </div>
                                <div className="bg-red-900/20 border border-red-500/50 p-4 rounded-xl mb-6 flex gap-3 items-start animate-pulse">
                                    <AlertCircle className="text-red-500 shrink-0 mt-0.5" size={18} />
                                    <div className="text-left">
                                        <p className="text-[11px] font-bold text-red-400 uppercase tracking-wider mb-1">Memo Required</p>
                                        <p className="text-[11px] text-gray-300 leading-relaxed">
                                            You <span className="text-white font-bold">MUST</span> include your Player ID <span className="font-mono text-zec-gold bg-white/5 px-1.5 py-0.5 rounded border border-white/10">{user?.playerId}</span> in the transaction memo/note field. 
                                        </p>
                                    </div>
                                </div>
                                <button 
                                    onClick={() => setVerifyStatus('INPUT')}
                                    className="w-full py-4 rounded-xl bg-zec-gold text-black font-bold text-lg hover:bg-yellow-400 hover:scale-[1.02] transition-all shadow-lg shadow-yellow-500/20 flex items-center justify-center gap-2"
                                >
                                    I Have Sent It
                                </button>
                            </>
                        )}
                        {(verifyStatus === 'INPUT' || verifyStatus === 'VERIFYING') && (
                             <>
                                <div className="text-center mb-6">
                                    <div className="w-16 h-16 bg-blue-500/10 rounded-full flex items-center justify-center mx-auto mb-4 text-blue-400 border border-blue-500/20">
                                        <RefreshCw size={32} />
                                    </div>
                                    <h3 className="text-xl font-bold mb-2">Final Step</h3>
                                    <p className="text-xs text-gray-400">Please provide the transaction details.</p>
                                </div>
                                <div className="mb-6">
                                    <label className="text-[10px] uppercase tracking-wider text-gray-500 font-bold mb-2 block">Transaction ID (TXID)</label>
                                    <input 
                                        type="text" 
                                        value={txId}
                                        onChange={(e) => setTxId(e.target.value)}
                                        placeholder="Enter your Transaction ID..."
                                        className="w-full bg-black border border-white/10 rounded-xl p-4 text-white focus:border-zec-gold outline-none text-sm font-mono"
                                        disabled={verifyStatus === 'VERIFYING'}
                                    />
                                    <p className="text-[10px] text-gray-500 mt-2">Found in your wallet's transaction history.</p>
                                </div>
                                <button 
                                    onClick={handleVerifyPayment}
                                    disabled={verifyStatus === 'VERIFYING' || !txId.trim()}
                                    className="w-full py-4 rounded-xl bg-zec-gold text-black font-bold text-sm hover:bg-yellow-400 transition-colors flex items-center justify-center gap-2 disabled:opacity-50 disabled:cursor-not-allowed"
                                >
                                    {verifyStatus === 'VERIFYING' ? (
                                        <>
                                            <Loader2 size={18} className="animate-spin" /> Verifying...
                                        </>
                                    ) : (
                                        'Verify Payment'
                                    )}
                                </button>
                                {verifyStatus !== 'VERIFYING' && (
                                    <button 
                                        onClick={() => setVerifyStatus('IDLE')}
                                        className="w-full py-3 mt-2 rounded-xl bg-transparent text-gray-500 text-xs font-bold hover:text-white"
                                    >
                                        Back
                                    </button>
                                )}
                            </>
                        )}
                        {verifyStatus === 'SUCCESS' && (
                            <div className="text-center py-6">
                                <div className="w-20 h-20 bg-green-500/10 rounded-full flex items-center justify-center mx-auto mb-4 text-green-500 border border-green-500/20 animate-in zoom-in">
                                    <CheckCircle size={48} />
                                </div>
                                <h3 className="text-2xl font-black text-white mb-2">Verified Successfully</h3>
                                <p className="text-gray-400 text-sm mb-8 px-4">
                                    Your account is now unlocked. You can now enter The Arena.
                                </p>
                                <button 
                                    onClick={handleCloseVerify}
                                    className="w-full py-4 rounded-xl bg-zec-gold text-black font-bold text-sm hover:bg-yellow-400 transition-colors"
                                >
                                    Continue
                                </button>
                            </div>
                        )}
                        {verifyStatus === 'ERROR' && (
                            <div className="text-center py-6">
                                <div className="w-20 h-20 bg-red-500/10 rounded-full flex items-center justify-center mx-auto mb-4 text-red-500 border border-red-500/20 animate-in zoom-in">
                                    <AlertCircle size={48} />
                                </div>
                                <h3 className="text-xl font-black text-white mb-2">Verification Failed</h3>
                                <p className="text-gray-400 text-sm mb-8 px-4">
                                    We could not verify transaction <span className="font-mono text-white">{txId.slice(0,8)}...</span>. Please check the ID and try again.
                                </p>
                                <div className="flex gap-3">
                                    <button 
                                        onClick={() => setVerifyStatus('INPUT')}
                                        className="flex-1 py-3 rounded-xl bg-zec-gold text-black font-bold text-sm hover:bg-yellow-400 transition-colors flex items-center justify-center gap-2"
                                    >
                                        <RefreshCw size={16} /> Retry
                                    </button>
                                </div>
                            </div>
                        )}
                    </div>
                </div>
            </div>
      )}
    </div>
  );
};
