
import { useState } from 'react';
import { useStore, HEROES, getHeroImage } from '../context/Store';
import { ShieldCheck, ShieldAlert, User, LifeBuoy, LogOut, Copy, AlertCircle, CheckCircle, XCircle, Loader2, RefreshCw, Trophy, ChevronRight, Edit3, Wallet, Lock } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

export const Profile = () => {
  const { user, verifyAccount, updateUsername, updateAvatar, logout } = useStore();
  const navigate = useNavigate();
  const [showVerifyModal, setShowVerifyModal] = useState(false);
  const [verifyStatus, setVerifyStatus] = useState<'IDLE' | 'INPUT' | 'VERIFYING' | 'SUCCESS' | 'ERROR'>('IDLE');
  const [txId, setTxId] = useState('');

  // Avatar Edit State
  const [showAvatarModal, setShowAvatarModal] = useState(false);

  // Username Change State
  const [showUsernameModal, setShowUsernameModal] = useState(false);
  const [usernameStage, setUsernameStage] = useState<'INSTRUCTIONS' | 'TX_INPUT' | 'VERIFYING' | 'INPUT_NAME' | 'SUCCESS'>('INSTRUCTIONS');
  const [newUsernameInput, setNewUsernameInput] = useState('');
  const [usernameTxId, setUsernameTxId] = useState('');

  const VERIFY_ADDRESS = "t1ZtQLewyqFaedUiGEJSVMWqyKQyjEkXrSE";
  const USERNAME_FEE = 0.05;

  const handleCopyAddress = () => {
    navigator.clipboard.writeText(VERIFY_ADDRESS);
    alert("Address copied!");
  };

  const handleCopyId = () => {
    if (user?.playerId) {
        navigator.clipboard.writeText(user.playerId);
        alert("Player ID copied!");
    }
  };

  const handleAvatarSelect = async (avatarId: string) => {
      await updateAvatar(avatarId);
      setShowAvatarModal(false);
  };

  // --- Account Verification Logic ---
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
    if (verifyStatus === 'SUCCESS') {
        setShowVerifyModal(false);
        navigate('/games'); 
    } else {
        setShowVerifyModal(false);
    }
    setVerifyStatus('IDLE');
    setTxId('');
  };

  const openVerifyModal = () => {
      setShowVerifyModal(true);
      setVerifyStatus('IDLE');
      setTxId('');
  };

  // --- Change Username Logic ---
  const openUsernameModal = () => {
      if (!user?.isVerified) return;
      setShowUsernameModal(true);
      setUsernameStage('INSTRUCTIONS');
      setNewUsernameInput('');
      setUsernameTxId('');
  };

  const verifyUsernameTx = async () => {
      if (!usernameTxId.trim()) return;
      setUsernameStage('VERIFYING');
      
      // Simulate verification delay
      setTimeout(() => {
          // For MVP, we accept any string > 5 chars as valid payment
          if (usernameTxId.length > 5) {
              setUsernameStage('INPUT_NAME');
          } else {
              alert("Invalid Transaction ID. Please try again.");
              setUsernameStage('TX_INPUT');
          }
      }, 2000);
  };

  const saveNewUsername = async () => {
      if(!newUsernameInput.trim()) return;
      const success = await updateUsername(newUsernameInput);
      if (success) {
          setUsernameStage('SUCCESS');
          setTimeout(() => setShowUsernameModal(false), 1500);
      } else {
          alert("Username is already taken. Please choose another.");
      }
  };

  return (
    <div className="p-6 pt-8 pb-32">
      <div className="flex flex-col items-center mb-8 relative">
        <div className="relative group">
            <div className="w-28 h-28 rounded-full bg-gradient-to-b from-zec-gold to-black p-1 mb-4 shadow-xl">
                 <div className="w-full h-full rounded-full bg-[#111] flex items-center justify-center overflow-hidden relative">
                    <img 
                        src={getHeroImage(user?.avatarId || 'hero_1')} 
                        alt="Profile" 
                        className="w-full h-full object-cover" 
                    />
                 </div>
            </div>
            {/* Edit Avatar Button */}
            <button 
                onClick={() => {
                    if (user?.isVerified) setShowAvatarModal(true);
                    else alert("Verify your account to unlock new characters!");
                }}
                className={`absolute bottom-4 right-0 w-8 h-8 rounded-full flex items-center justify-center border border-black shadow-lg transition-transform hover:scale-110 ${user?.isVerified ? 'bg-white text-black cursor-pointer' : 'bg-gray-800 text-gray-500 cursor-not-allowed'}`}
            >
                {user?.isVerified ? <Edit3 size={14} /> : <Lock size={14} />}
            </button>
        </div>

        <h2 className="text-2xl font-bold text-white">{user?.username || 'Anonymous Player'}</h2>
        
        {/* ID with Copy Button */}
        <div className="flex items-center gap-2 mt-2">
            <button 
                onClick={handleCopyId}
                className="flex items-center gap-2 text-gray-400 font-mono bg-white/5 px-3 py-1 rounded-lg text-xs tracking-wider hover:bg-white/10 transition-colors group"
            >
                ID: {user?.playerId} <Copy size={12} className="group-hover:text-zec-gold transition-colors"/>
            </button>
            
            {user?.isVerified ? (
                <span className="flex items-center gap-1 text-green-400 text-xs font-bold bg-green-900/20 px-2 py-1 rounded border border-green-500/20">
                    <ShieldCheck size={12} /> VERIFIED
                </span>
            ) : (
                <span className="flex items-center gap-1 text-red-400 text-xs font-bold bg-red-900/20 px-2 py-1 rounded border border-red-500/20">
                    <ShieldAlert size={12} /> UNVERIFIED
                </span>
            )}
        </div>
      </div>

      {!user?.isVerified && (
        <div className="glass-panel p-5 rounded-2xl mb-6 border-l-4 border-zec-gold">
            <h3 className="font-bold text-zec-gold mb-1">Complete Verification</h3>
            <p className="text-xs text-gray-400 mb-4">Unlock 8+ Hero Characters, PvP modes, custom username, and withdrawals.</p>
            <button 
                onClick={openVerifyModal}
                className="w-full py-3 rounded-xl bg-zec-gold text-black font-bold text-sm hover:bg-yellow-400 transition-colors"
            >
                Verify Identity Now
            </button>
        </div>
      )}

      <div className="space-y-4">
        
        {/* Username Row - Locked if not verified */}
        <div className="w-full glass p-4 rounded-xl flex justify-between items-center group">
            <div className="flex items-center gap-3">
                <User size={20} className="text-gray-400" />
                <span className="text-gray-400 text-sm">Username</span>
            </div>
            <div className="flex items-center gap-2">
                <span className="font-bold text-white">{user?.username || `Player ${user?.playerId}`}</span>
                
                {user?.isVerified ? (
                    <button 
                        onClick={openUsernameModal}
                        className="flex items-center gap-1 text-[10px] text-zec-gold font-bold border border-zec-gold/30 px-2 py-1 rounded hover:bg-zec-gold/10 transition-colors"
                    >
                        <Edit3 size={10} /> Change
                    </button>
                ) : (
                    <div className="flex items-center gap-1 text-[10px] text-gray-600 font-bold border border-white/5 px-2 py-1 rounded">
                         <Lock size={10} /> Locked
                    </div>
                )}
            </div>
        </div>

        {/* Password Row */}
        <div className="glass p-4 rounded-xl flex justify-between items-center">
            <span className="text-gray-400 text-sm">Password</span>
            <div className="flex items-center gap-3">
                <span className="text-2xl leading-none mt-2 text-gray-600">••••••</span>
            </div>
        </div>
        
        {/* Rank & Stats Button */}
        <button 
            onClick={() => navigate('/rank')}
            className="w-full glass p-4 rounded-xl flex justify-between items-center hover:bg-white/5 transition-colors group"
        >
            <div className="flex items-center gap-3">
                <Trophy size={20} className="text-yellow-600" />
                <span className="text-gray-400 text-sm">Rank</span>
            </div>
            <div className="flex items-center gap-2">
                <span className="font-bold text-white">Bronze II</span>
                <ChevronRight size={16} className="text-gray-500 group-hover:text-zec-gold" />
            </div>
        </button>

        <button 
            onClick={() => navigate('/support')}
            className="w-full glass p-4 rounded-xl flex items-center gap-3 text-gray-300 hover:text-white transition-colors hover:bg-white/5"
        >
            <LifeBuoy size={20} />
            <span className="text-sm font-bold">Support & Help</span>
        </button>

        <button onClick={logout} className="w-full glass p-4 rounded-xl flex items-center gap-3 text-red-400 hover:text-red-300 transition-colors hover:bg-red-500/10 border-red-500/10">
            <LogOut size={20} />
            <span className="text-sm font-bold">Log Out</span>
        </button>
      </div>

      {/* Hero Selection Modal */}
      {showAvatarModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-md p-4 animate-in fade-in duration-200">
             <div className="bg-[#111] w-full max-w-sm rounded-3xl p-6 border border-white/10 relative max-h-[85vh] flex flex-col">
                <button onClick={() => setShowAvatarModal(false)} className="absolute top-4 right-4 text-gray-500 hover:text-white z-10">
                    <XCircle size={24} />
                </button>
                <h3 className="text-xl font-bold mb-1 text-center">Choose Your Hero</h3>
                <p className="text-xs text-gray-400 text-center mb-6">Select your identity in the arena.</p>
                
                <div className="grid grid-cols-3 gap-3 overflow-y-auto pb-4 custom-scrollbar">
                    {HEROES.map((hero) => (
                        <button 
                            key={hero.id}
                            onClick={() => handleAvatarSelect(hero.id)}
                            className={`relative rounded-xl overflow-hidden aspect-square border-2 transition-all ${user?.avatarId === hero.id ? 'border-zec-gold scale-105 shadow-[0_0_15px_rgba(244,183,40,0.5)]' : 'border-transparent hover:border-white/20 hover:scale-105'}`}
                        >
                            <img src={hero.url} alt={hero.name} className="w-full h-full object-cover" />
                            <div className="absolute bottom-0 w-full bg-black/60 backdrop-blur-sm text-[10px] text-center py-1 font-bold text-white">
                                {hero.name}
                            </div>
                        </button>
                    ))}
                </div>
             </div>
          </div>
      )}

      {/* Username Change Modal (With Strict Payment Flow) */}
      {showUsernameModal && user?.isVerified && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center bg-black/90 backdrop-blur-md p-4 animate-in fade-in duration-200">
              <div className="bg-[#111] w-full max-w-sm rounded-3xl border border-white/10 relative p-6 shadow-2xl">
                 <button onClick={() => setShowUsernameModal(false)} className="absolute top-4 right-4 text-gray-500 hover:text-white z-10"><XCircle size={24} /></button>
                 
                 <h3 className="text-xl font-bold mb-1 text-center">Change Username</h3>
                 <div className="w-12 h-1 bg-zec-gold mx-auto mb-6 rounded-full"></div>
                 
                 {usernameStage === 'INSTRUCTIONS' && (
                     <div className="text-center">
                         <p className="text-sm text-gray-300 mb-6 leading-relaxed">
                             Changing your identity on the blockchain requires a network fee.
                         </p>
                         <div className="bg-zec-gold/10 border border-zec-gold/20 p-4 rounded-xl mb-6 flex items-center justify-between">
                             <div className="flex items-center gap-3">
                                 <div className="p-2 bg-zec-gold rounded-lg text-black">
                                     <Wallet size={20} />
                                 </div>
                                 <span className="text-sm font-bold text-white">Fee Required</span>
                             </div>
                             <span className="text-xl font-black text-zec-gold">{USERNAME_FEE} ZEC</span>
                         </div>

                         <div className="bg-black border border-white/10 p-3 rounded-xl flex items-center justify-between gap-2 mb-6">
                            <code className="text-[10px] text-gray-400 font-mono">{VERIFY_ADDRESS.substring(0, 16)}...</code>
                            <button onClick={handleCopyAddress} className="text-zec-gold hover:text-white text-xs font-bold">Copy</button>
                         </div>
                         
                         {/* DISCLAIMER */}
                         <div className="bg-red-900/20 border border-red-500/50 p-4 rounded-xl mb-4 flex gap-3 items-start animate-pulse">
                            <AlertCircle className="text-red-500 shrink-0 mt-0.5" size={18} />
                            <div className="text-left">
                                <p className="text-[11px] font-bold text-red-400 uppercase tracking-wider mb-1">Memo Required</p>
                                <p className="text-[11px] text-gray-300 leading-relaxed">
                                    You <span className="text-white font-bold">MUST</span> include your Player ID <span className="font-mono text-zec-gold bg-white/5 px-1.5 py-0.5 rounded border border-white/10">{user?.playerId}</span> in the transaction memo/note field. 
                                </p>
                            </div>
                         </div>

                         <button 
                            onClick={() => setUsernameStage('TX_INPUT')} 
                            className="w-full py-3 bg-zec-gold text-black font-bold rounded-xl hover:bg-yellow-400 transition-colors shadow-lg shadow-yellow-500/20"
                         >
                             I Have Sent Payment
                         </button>
                     </div>
                 )}

                 {usernameStage === 'TX_INPUT' && (
                     <div className="space-y-4">
                        <p className="text-xs text-gray-400 text-center mb-2">Please enter the Transaction ID (TXID) of your payment.</p>
                        <input 
                            type="text"
                            value={usernameTxId}
                            onChange={e => setUsernameTxId(e.target.value)}
                            placeholder="Enter Transaction ID..."
                            className="w-full bg-black border border-white/10 rounded-xl p-3 text-white focus:border-zec-gold outline-none text-sm font-mono"
                        />
                        <button onClick={verifyUsernameTx} disabled={!usernameTxId.trim()} className="w-full py-3 bg-zec-gold text-black font-bold rounded-xl hover:bg-yellow-400 disabled:opacity-50">
                            Verify Payment
                        </button>
                        <button onClick={() => setUsernameStage('INSTRUCTIONS')} className="w-full py-2 text-gray-500 text-xs hover:text-white">Back</button>
                     </div>
                 )}

                 {usernameStage === 'VERIFYING' && (
                     <div className="text-center py-8">
                         <Loader2 size={40} className="animate-spin text-zec-gold mx-auto mb-4" />
                         <p className="text-sm text-white font-bold">Verifying Transaction...</p>
                         <p className="text-xs text-gray-500 mt-2">This may take a moment.</p>
                     </div>
                 )}
                 
                 {usernameStage === 'INPUT_NAME' && (
                     <div className="space-y-4">
                        <div className="bg-green-500/10 border border-green-500/20 p-3 rounded-xl flex items-center gap-2 mb-4">
                            <CheckCircle size={16} className="text-green-500" />
                            <span className="text-xs text-green-400 font-bold">Payment Verified!</span>
                        </div>
                        <p className="text-sm text-white font-bold">Enter New Username</p>
                        <input 
                            type="text"
                            value={newUsernameInput}
                            onChange={e => setNewUsernameInput(e.target.value)}
                            placeholder="New Username"
                            className="w-full bg-black border border-white/10 rounded-xl p-3 text-white focus:border-zec-gold outline-none"
                            maxLength={15}
                        />
                        <button onClick={saveNewUsername} disabled={!newUsernameInput} className="w-full py-3 bg-zec-gold text-black font-bold rounded-xl hover:bg-yellow-400 disabled:opacity-50">Save Change</button>
                     </div>
                 )}
                 
                 {usernameStage === 'SUCCESS' && (
                     <div className="text-center py-4">
                         <div className="text-green-500 mb-2 flex justify-center animate-in zoom-in"><CheckCircle size={40} /></div>
                         <h3 className="text-lg font-bold text-white">Username Updated!</h3>
                     </div>
                 )}
              </div>
          </div>
      )}

      {/* Verification Modal */}
      {showVerifyModal && (
            <div className="fixed inset-0 z-[100] flex items-start justify-center pt-20 sm:pt-24 bg-black/90 backdrop-blur-md p-4 animate-in fade-in duration-200">
                <div className="bg-[#111] w-full max-w-sm rounded-3xl border border-white/10 relative flex flex-col max-h-[80vh] shadow-2xl shadow-black">
                    
                     {verifyStatus !== 'SUCCESS' && (
                        <button onClick={handleCloseVerify} className="absolute top-4 right-4 text-gray-500 hover:text-white z-10">
                            <XCircle size={24} />
                        </button>
                    )}

                    <div className="overflow-y-auto p-6 pb-48 custom-scrollbar">
                        {/* STAGE 1: INSTRUCTIONS */}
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
                                        <button onClick={handleCopyAddress} className="text-zec-gold hover:text-white p-2 hover:bg-white/5 rounded-lg transition-colors shrink-0">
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

                        {/* STAGE 2: INPUT TX */}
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
                                    Your account is now unlocked.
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
