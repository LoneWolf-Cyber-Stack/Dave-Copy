
import { useState } from 'react';
import { useStore } from '../context/Store';
import { GameType } from '../types';
import { useNavigate } from 'react-router-dom';
import { Timer, Brain, Coins, Users, Sword, Trophy, Lock, Copy, AlertCircle, CheckCircle, XCircle, RefreshCw, Loader2 } from 'lucide-react';

export const Games = () => {
  const { user, createGame, verifyAccount } = useStore();
  const navigate = useNavigate();
  const [viewMode, setViewMode] = useState<'SOLO' | 'PVP'>('PVP');
  
  // Modal States
  const [showCreateModal, setShowCreateModal] = useState<GameType | null>(null);
  const [showVerifyModal, setShowVerifyModal] = useState(false);
  const [verifyStatus, setVerifyStatus] = useState<'IDLE' | 'INPUT' | 'VERIFYING' | 'SUCCESS' | 'ERROR'>('IDLE');
  const [txId, setTxId] = useState('');
  
  const [selectedStake, setSelectedStake] = useState(2);
  const [selectedPlayerCount, setSelectedPlayerCount] = useState(2);

  const stakes = [2, 5, 10, 20, 50, 100];
  const VERIFY_ADDRESS = "t1ZtQLewyqFaedUiGEJSVMWqyKQyjEkXrSE";

  const handleSoloPlay = (type: GameType) => {
      // Create a game with 0 stake and 1 player (Solo)
      createGame(type, 0, 1);
      // Navigate based on type
      if (type === GameType.PICTURE_MATCH) navigate('/play/match');
      else navigate('/play/rush');
  };

  const handleCreatePvpRoom = () => {
    if (!showCreateModal) return;
    createGame(showCreateModal, selectedStake, selectedPlayerCount);
    setShowCreateModal(null);
    navigate('/lobby');
  };

  const openCreateModal = (type: GameType) => {
      if (user?.isVerified) {
          setShowCreateModal(type);
          // Reset defaults
          setSelectedStake(2);
          setSelectedPlayerCount(2);
      } else {
          // Fallback if somehow they clicked create without being verified (though UI blocks it)
          setShowVerifyModal(true);
          setVerifyStatus('IDLE');
          setTxId('');
      }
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
          // Simulate API call time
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
      if (verifyStatus === 'SUCCESS') {
          setShowVerifyModal(false);
          // Redirect logic or state update is automatic via context
      } else {
          setShowVerifyModal(false);
      }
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
                onClick={() => viewMode === 'SOLO' ? handleSoloPlay(type) : openCreateModal(type)}
                disabled={disabled}
                className={`w-full py-4 rounded-xl font-bold text-sm transition-all flex items-center justify-center gap-2 ${
                    viewMode === 'PVP' 
                    ? `bg-${color}-500 text-black hover:bg-${color}-400 shadow-lg` 
                    : 'bg-white/10 text-white hover:bg-white/20'
                }`}
            >
                {viewMode === 'PVP' ? (
                    <>
                        <Sword size={16} /> Create Room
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
    <div className="p-6 pt-8 pb-24">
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

      {/* Game Content - Locked if PvP and Unverified */}
      {viewMode === 'PVP' && !user?.isVerified ? (
          <div className="relative rounded-3xl overflow-hidden border border-white/10 min-h-[500px]">
             {/* Background (Blurred) */}
             <div className="absolute inset-0 p-6 space-y-6 opacity-20 blur-sm grayscale pointer-events-none select-none">
                <GameCard 
                    type={GameType.PICTURE_RUSH}
                    title="Picture Rush"
                    desc="Guess the word associated with the image."
                    icon={Timer}
                    color="yellow"
                    disabled={true} 
                />
                <GameCard 
                    type={GameType.PICTURE_MATCH}
                    title="Picture Match"
                    desc="Find matching pairs in a 5x5 grid."
                    icon={Brain}
                    color="blue"
                    disabled={true} 
                />
             </div>

             {/* Lock Overlay */}
             <div className="absolute inset-0 z-10 flex flex-col items-center justify-center p-6 bg-black/50 backdrop-blur-sm">
                <div className="w-24 h-24 rounded-full bg-white/5 flex items-center justify-center mb-6 border border-white/10 shadow-2xl relative group">
                    <div className="absolute inset-0 bg-zec-gold/20 rounded-full animate-pulse"></div>
                    <Lock size={48} className="text-zec-gold relative z-10" />
                </div>
                <h2 className="text-3xl font-black text-white mb-2 text-center tracking-tight">PvP MODE LOCKED</h2>
                <p className="text-gray-400 text-center max-w-xs mb-8 text-sm leading-relaxed">
                    You must verify your identity to enter The Arena, create staked matches, and earn ZEC.
                </p>
                <button 
                    onClick={openVerifyModal}
                    className="bg-zec-gold text-black font-black py-4 px-12 rounded-xl hover:scale-105 transition-transform shadow-[0_0_30px_rgba(244,183,40,0.4)] uppercase tracking-widest"
                >
                    Verify Account
                </button>
             </div>
          </div>
      ) : (
        <div className="space-y-6">
            <GameCard 
                type={GameType.PICTURE_RUSH}
                title="Picture Rush"
                desc="Guess the word associated with the image before time runs out."
                icon={Timer}
                color="yellow" 
            />
            <GameCard 
                type={GameType.PICTURE_MATCH}
                title="Picture Match"
                desc="Find matching pairs in a 5x5 grid. Memory and speed are key."
                icon={Brain}
                color="blue" 
            />
        </div>
      )}

      {/* Create Room Modal */}
      {showCreateModal && (
          <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center bg-black/90 backdrop-blur-md p-4 animate-in fade-in duration-200">
              <div className="bg-[#111] w-full max-w-sm rounded-3xl border border-white/10 relative flex flex-col max-h-[85vh]">
                  <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-transparent via-zec-gold to-transparent opacity-50 z-10"></div>
                  
                  <div className="overflow-y-auto p-6 pb-48 custom-scrollbar">
                      <h3 className="text-xl font-bold mb-6 text-center">Create PvP Room</h3>
                      
                      <div className="mb-6">
                        <p className="text-xs text-gray-400 uppercase tracking-wider font-bold mb-3 flex items-center gap-2">
                            <Coins size={14} /> Stake Amount
                        </p>
                        <div className="grid grid-cols-3 gap-3">
                            {stakes.map(s => (
                                <button 
                                    key={s}
                                    onClick={() => setSelectedStake(s)}
                                    className={`py-3 rounded-xl font-bold border transition-all ${selectedStake === s ? 'bg-zec-gold text-black border-zec-gold shadow-[0_0_10px_rgba(244,183,40,0.3)]' : 'bg-black border-white/10 text-gray-500 hover:bg-white/5'}`}
                                >
                                    ${s}
                                </button>
                            ))}
                        </div>
                      </div>

                      {showCreateModal === GameType.PICTURE_RUSH && (
                        <div className="mb-6">
                            <p className="text-xs text-gray-400 uppercase tracking-wider font-bold mb-3 flex items-center gap-2">
                                <Users size={14} /> Max Players
                            </p>
                            <div className="flex gap-3">
                                {[2, 5, 10].map(count => (
                                    <button 
                                        key={count}
                                        onClick={() => setSelectedPlayerCount(count)}
                                        className={`flex-1 py-3 rounded-xl font-bold border transition-all ${selectedPlayerCount === count ? 'bg-white text-black border-white' : 'bg-black border-white/10 text-gray-500 hover:bg-white/5'}`}
                                    >
                                        {count}
                                    </button>
                                ))}
                            </div>
                        </div>
                      )}

                      <div className="bg-zinc-900/50 p-4 rounded-xl mb-6 border border-white/5">
                          <div className="flex justify-between items-center mb-2">
                            <span className="text-xs text-gray-400">Your Stake</span>
                            <span className="text-sm font-bold text-white">${selectedStake.toFixed(2)}</span>
                          </div>
                          <div className="flex justify-between items-center mb-2">
                            <span className="text-xs text-gray-400">Platform Fee</span>
                            <span className="text-sm font-bold text-red-400">10%</span>
                          </div>
                          <div className="w-full h-px bg-white/10 my-2"></div>
                          <div className="flex justify-between items-center">
                            <span className="text-sm font-bold text-zec-gold">Potential Pot</span>
                            <span className="text-xl font-black text-green-400">
                                ${(selectedStake * selectedPlayerCount * 0.9).toFixed(2)}
                            </span>
                          </div>
                      </div>

                      <button 
                        onClick={handleCreatePvpRoom}
                        className="w-full py-4 rounded-xl bg-zec-gold text-black font-bold text-sm hover:scale-[1.02] transition-transform shadow-lg shadow-yellow-500/20 mb-3"
                      >
                        CONFIRM & CREATE
                      </button>
                      <button 
                        onClick={() => setShowCreateModal(null)}
                        className="w-full py-3 rounded-xl text-gray-500 text-sm font-bold hover:text-white bg-white/5 hover:bg-white/10 transition-colors"
                      >
                        Cancel
                      </button>
                  </div>
              </div>
          </div>
      )}

      {/* Verification Payment Modal */}
      {showVerifyModal && (
            <div className="fixed inset-0 z-[100] flex items-start justify-center pt-20 sm:pt-24 bg-black/90 backdrop-blur-md p-4 animate-in fade-in duration-200">
                <div className="bg-[#111] w-full max-w-sm rounded-3xl border border-white/10 relative flex flex-col max-h-[80vh] shadow-2xl shadow-black">
                    
                    {/* Close Button - Fixed position inside container */}
                    {verifyStatus !== 'SUCCESS' && (
                        <button onClick={handleCloseVerify} className="absolute top-4 right-4 text-gray-500 hover:text-white z-10">
                            <XCircle size={24} />
                        </button>
                    )}

                    <div className="overflow-y-auto p-6 pb-48 custom-scrollbar">
                        {/* IDLE STATE */}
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

                                {/* DISCLAIMER */}
                                <div className="bg-red-900/20 border border-red-500/50 p-4 rounded-xl mb-6 flex gap-3 items-start animate-pulse">
                                    <AlertCircle className="text-red-500 shrink-0 mt-0.5" size={18} />
                                    <div className="text-left">
                                        <p className="text-[11px] font-bold text-red-400 uppercase tracking-wider mb-1">Memo Required</p>
                                        <p className="text-[11px] text-gray-300 leading-relaxed">
                                            You <span className="text-white font-bold">MUST</span> include your Player ID <span className="font-mono text-zec-gold bg-white/5 px-1.5 py-0.5 rounded border border-white/10">{user?.playerId}</span> in the transaction memo/note field. 
                                        </p>
                                        <p className="text-[10px] text-red-400 mt-1 italic">Funds sent without a memo cannot be credited.</p>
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

                        {/* INPUT & VERIFYING STATE */}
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

                        {/* SUCCESS STATE */}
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

                        {/* ERROR STATE */}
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
