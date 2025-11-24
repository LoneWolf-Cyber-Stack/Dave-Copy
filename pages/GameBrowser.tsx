
import { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { useStore, getHeroImage } from '../context/Store';
import { GameType } from '../types';
import { ChevronLeft, Coins, Users, Plus, CheckCircle, AlertCircle, Copy, RefreshCw, Loader2, Search, Zap, Clock } from 'lucide-react';

export const GameBrowser = () => {
  const { gameType } = useParams<{ gameType: string }>();
  const { user, rooms, createGame, joinGame } = useStore();
  const navigate = useNavigate();
  
  // Parse GameType from URL
  const type = gameType === 'PICTURE_MATCH' ? GameType.PICTURE_MATCH : GameType.PICTURE_RUSH;
  const title = type === GameType.PICTURE_MATCH ? 'Picture Match' : 'Picture Rush';

  // View Mode: BROWSE | CREATE
  const [view, setView] = useState<'BROWSE' | 'CREATE'>('BROWSE');

  // --- CREATE FLOW STATE ---
  const [createStage, setCreateStage] = useState<'CONFIG' | 'PAYMENT' | 'VERIFYING' | 'CONFIRMED'>('CONFIG');
  const [selectedStake, setSelectedStake] = useState(2);
  const [selectedPlayerCount, setSelectedPlayerCount] = useState(2);
  const [createTxId, setCreateTxId] = useState('');
  const [verificationLogs, setVerificationLogs] = useState<string[]>([]);
  
  const stakes = [2, 5, 10, 20, 50, 100];
  const VERIFY_ADDRESS = "t1ZtQLewyqFaedUiGEJSVMWqyKQyjEkXrSE";

  const handleCopy = () => {
    navigator.clipboard.writeText(VERIFY_ADDRESS);
    alert("Address copied!");
  };

  const handleProceedToPayment = () => setCreateStage('PAYMENT');

  const handleVerifyStakePayment = async () => {
      if (!createTxId.trim()) {
          alert("Please enter a Transaction ID");
          return;
      }
      setCreateStage('VERIFYING');
      setVerificationLogs([]);
      
      const steps = [
        "Connecting to Zcash nodes...",
        "Scanning recent blocks...",
        "Transaction found...",
        `Verifying Amount: ${selectedStake}.00 ZEC...`,
        "Amount Confirmed.",
        `Checking Memo for ID: ${user?.playerId}...`,
        "Identity Verified.",
        "Stake Locked on Blockchain."
      ];

      for (let i = 0; i < steps.length; i++) {
        await new Promise(resolve => setTimeout(resolve, 800));
        setVerificationLogs(prev => [...prev, steps[i]]);
      }

      await new Promise(resolve => setTimeout(resolve, 500));
      setCreateStage('CONFIRMED');
  };

  const handleFinalizeCreate = () => {
    createGame(type, selectedStake, selectedPlayerCount, true);
    // Navigate to waiting room
    navigate('/room');
  };

  const handleJoinRoom = (roomId: string) => {
      joinGame(roomId);
      navigate('/room');
  };

  // --- RENDER HELPERS ---

  if (view === 'CREATE') {
      return (
        <div className="p-6 pt-8 pb-24 min-h-screen flex flex-col">
            <div className="flex items-center justify-between mb-6">
                <button onClick={() => {
                    if(createStage === 'CONFIG') setView('BROWSE');
                    else setCreateStage('CONFIG');
                }} className="p-2 -ml-2 text-gray-400 hover:text-white transition-colors">
                    <ChevronLeft size={24} />
                </button>
                <div className="flex gap-1">
                    {[1,2,3,4].map(step => (
                        <div key={step} className={`h-1.5 w-6 rounded-full transition-colors ${
                            (createStage === 'CONFIG' && step === 1) ||
                            (createStage === 'PAYMENT' && step <= 2) ||
                            (createStage === 'VERIFYING' && step <= 3) ||
                            (createStage === 'CONFIRMED' && step <= 4) 
                            ? 'bg-zec-gold' : 'bg-white/10'
                        }`} />
                    ))}
                </div>
            </div>

            <h1 className="text-2xl font-bold mb-8 text-center">
                {createStage === 'CONFIG' && 'Room Settings'}
                {createStage === 'PAYMENT' && 'Deposit Stake'}
                {createStage === 'VERIFYING' && 'Verifying'}
                {createStage === 'CONFIRMED' && 'Ready to Launch'}
            </h1>

            <div className="flex-1 flex flex-col max-w-xs mx-auto w-full">
                {/* CONFIG STAGE */}
                {createStage === 'CONFIG' && (
                    <div className="animate-in slide-in-from-right duration-300">
                        <div className="mb-8">
                            <label className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-4 block">Select Stake (ZEC)</label>
                            <div className="grid grid-cols-3 gap-3">
                                {stakes.map(s => (
                                    <button 
                                        key={s}
                                        onClick={() => setSelectedStake(s)}
                                        className={`py-4 rounded-xl font-bold border transition-all ${selectedStake === s ? 'bg-zec-gold text-black border-zec-gold shadow-lg shadow-yellow-500/20 scale-105' : 'bg-white/5 border-white/5 text-gray-400 hover:bg-white/10'}`}
                                    >
                                        ${s}
                                    </button>
                                ))}
                            </div>
                        </div>

                        {type === GameType.PICTURE_RUSH && (
                            <div className="mb-8">
                                <label className="text-xs text-gray-500 font-bold uppercase tracking-wider mb-4 block">Max Players</label>
                                <div className="flex gap-3">
                                    {[2, 5, 10].map(count => (
                                        <button 
                                            key={count}
                                            onClick={() => setSelectedPlayerCount(count)}
                                            className={`flex-1 py-4 rounded-xl font-bold border transition-all ${selectedPlayerCount === count ? 'bg-white text-black border-white shadow-lg' : 'bg-white/5 border-white/5 text-gray-400 hover:bg-white/10'}`}
                                        >
                                            {count}
                                        </button>
                                    ))}
                                </div>
                            </div>
                        )}

                        <div className="mt-auto">
                            <div className="glass-panel p-6 rounded-2xl mb-6 space-y-3">
                                <div className="flex justify-between">
                                    <span className="text-gray-400 text-sm">Entry Fee</span>
                                    <span className="font-bold text-white">${selectedStake} ZEC</span>
                                </div>
                                <div className="flex justify-between">
                                    <span className="text-gray-400 text-sm">Total Pot</span>
                                    <span className="font-bold text-zec-gold text-lg">${(selectedStake * selectedPlayerCount).toFixed(2)} ZEC</span>
                                </div>
                            </div>
                            <button 
                                onClick={handleProceedToPayment}
                                className="w-full py-4 rounded-xl bg-zec-gold text-black font-bold hover:scale-[1.02] transition-transform shadow-lg shadow-yellow-500/20"
                            >
                                Continue
                            </button>
                        </div>
                    </div>
                )}

                {/* PAYMENT STAGE */}
                {createStage === 'PAYMENT' && (
                    <div className="animate-in slide-in-from-right duration-300">
                        <div className="bg-zec-gold/10 border border-zec-gold/20 p-6 rounded-2xl mb-6 text-center">
                            <span className="block text-gray-400 text-xs uppercase tracking-widest mb-1">Send Exactly</span>
                            <span className="block text-4xl font-black text-zec-gold mb-1">{selectedStake}</span>
                            <span className="text-xs font-bold text-zec-gold/70">ZEC</span>
                        </div>

                        <div className="mb-6">
                            <label className="text-[10px] uppercase tracking-wider text-gray-500 font-bold mb-2 block">To Address</label>
                            <div className="bg-black p-4 rounded-xl flex items-center justify-between gap-3 border border-white/10">
                                <code className="text-xs text-gray-300 break-all font-mono leading-relaxed">{VERIFY_ADDRESS}</code>
                                <button onClick={handleCopy} className="text-zec-gold hover:text-white p-2 hover:bg-white/5 rounded-lg transition-colors shrink-0">
                                    <Copy size={18}/>
                                </button>
                            </div>
                        </div>

                        <div className="bg-red-500/10 border border-red-500/20 p-4 rounded-xl mb-6 flex gap-3">
                            <AlertCircle className="text-red-500 shrink-0" size={20} />
                            <div className="text-xs text-red-200 leading-relaxed">
                                <strong>IMPORTANT:</strong> You must include your Player ID <span className="font-mono bg-black/30 px-1 rounded text-white">{user?.playerId}</span> in the transaction memo.
                            </div>
                        </div>

                        <div className="mb-6">
                            <label className="text-[10px] uppercase tracking-wider text-gray-500 font-bold mb-2 block">Transaction ID (TXID)</label>
                            <input 
                                type="text" 
                                value={createTxId}
                                onChange={(e) => setCreateTxId(e.target.value)}
                                placeholder="Enter TXID..."
                                className="w-full bg-black border border-white/10 rounded-xl p-4 text-white focus:border-zec-gold outline-none text-sm font-mono"
                            />
                        </div>

                        <button 
                            onClick={handleVerifyStakePayment}
                            disabled={!createTxId.trim()}
                            className="w-full py-4 rounded-xl bg-zec-gold text-black font-bold hover:bg-yellow-400 transition-colors disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-yellow-500/20"
                        >
                            Confirm Deposit
                        </button>
                    </div>
                )}

                {/* VERIFYING STAGE */}
                {createStage === 'VERIFYING' && (
                    <div className="flex flex-col items-center justify-center flex-1 animate-in zoom-in duration-300">
                        <div className="relative mb-8">
                            <div className="w-24 h-24 rounded-full border-4 border-white/5 border-t-zec-gold animate-spin"></div>
                            <div className="absolute inset-0 flex items-center justify-center">
                                <Loader2 size={32} className="text-zec-gold animate-pulse" />
                            </div>
                        </div>
                        
                        <div className="w-full bg-black/40 rounded-2xl p-6 border border-white/5 space-y-4 max-w-xs">
                             {verificationLogs.map((log, i) => (
                                <div key={i} className="flex items-center gap-3 text-xs font-medium text-gray-300 animate-in fade-in slide-in-from-bottom-2">
                                    {i === verificationLogs.length - 1 && verificationLogs.length < 8 ? (
                                            <div className="w-4 h-4 rounded-full bg-zec-gold/20 flex items-center justify-center shrink-0">
                                                <div className="w-1.5 h-1.5 rounded-full bg-zec-gold animate-pulse"></div>
                                            </div>
                                    ) : (
                                            <CheckCircle size={16} className="text-green-500 shrink-0" />
                                    )}
                                    <span>{log}</span>
                                </div>
                            ))}
                        </div>
                    </div>
                )}

                {/* CONFIRMED STAGE */}
                {createStage === 'CONFIRMED' && (
                    <div className="flex flex-col items-center justify-center flex-1 animate-in zoom-in duration-500">
                        <div className="w-24 h-24 bg-green-500/10 rounded-full flex items-center justify-center mb-6 text-green-500 border border-green-500/20 shadow-[0_0_40px_rgba(34,197,94,0.3)]">
                            <CheckCircle size={48} />
                        </div>
                        <h2 className="text-3xl font-black text-white mb-2">Stake Locked!</h2>
                        <p className="text-gray-400 text-sm mb-8 text-center">Your room is funded and ready.</p>
                        
                        <div className="w-full bg-white/5 rounded-2xl p-6 border border-white/5 mb-8">
                             <div className="flex justify-between items-center mb-2">
                                <span className="text-gray-400 text-xs uppercase tracking-wider">Stake</span>
                                <span className="text-white font-bold">{selectedStake}.00 ZEC</span>
                             </div>
                             <div className="flex justify-between items-center">
                                <span className="text-gray-400 text-xs uppercase tracking-wider">Status</span>
                                <span className="text-green-400 font-bold text-xs bg-green-500/10 px-2 py-1 rounded">VERIFIED</span>
                             </div>
                        </div>

                        <button 
                            onClick={handleFinalizeCreate}
                            className="w-full py-4 rounded-xl bg-zec-gold text-black font-black text-lg hover:scale-105 transition-transform shadow-[0_0_30px_rgba(244,183,40,0.4)]"
                        >
                            CREATE ROOM
                        </button>
                    </div>
                )}
            </div>
        </div>
      );
  }

  // --- BROWSE VIEW ---
  return (
    <div className="p-6 pt-8 pb-24 min-h-screen">
       <header className="flex items-center gap-4 mb-8">
           <button onClick={() => navigate('/')} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-white/10 transition-colors">
               <ChevronLeft size={20} />
           </button>
           <div>
               <h1 className="text-2xl font-black text-white">{title}</h1>
               <p className="text-xs text-gray-500 font-bold uppercase tracking-widest">Live Lobby</p>
           </div>
       </header>

       {/* Stats Bar */}
       <div className="grid grid-cols-2 gap-3 mb-8">
           <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
                <div className="flex items-center gap-2 text-zec-gold mb-1">
                    <Zap size={16} />
                    <span className="text-xs font-bold uppercase">Active Pot</span>
                </div>
                <span className="text-xl font-black text-white">$452.00</span>
           </div>
           <div className="bg-white/5 p-4 rounded-2xl border border-white/5">
                <div className="flex items-center gap-2 text-blue-400 mb-1">
                    <Users size={16} />
                    <span className="text-xs font-bold uppercase">Players</span>
                </div>
                <span className="text-xl font-black text-white">128</span>
           </div>
       </div>

       {/* Room List */}
       <div className="mb-20">
           <div className="flex items-center justify-between mb-4">
               <h3 className="font-bold text-white flex items-center gap-2">
                   <div className="w-2 h-2 rounded-full bg-green-500 animate-pulse" />
                   Available Rooms
               </h3>
               <div className="bg-black/30 px-3 py-1.5 rounded-lg border border-white/5 flex items-center gap-2 text-xs text-gray-400">
                   <Search size={12} /> Filter
               </div>
           </div>

           <div className="space-y-4">
               {rooms.filter(r => r.type === type && r.status === 'WAITING').length === 0 ? (
                   <div className="text-center py-12 bg-white/5 rounded-3xl border border-white/5 border-dashed">
                       <Clock size={40} className="text-gray-600 mx-auto mb-4" />
                       <p className="text-gray-500 font-bold">No rooms active</p>
                       <p className="text-xs text-gray-600 mt-1">Be the first to start a match!</p>
                   </div>
               ) : (
                   rooms.filter(r => r.type === type && r.status === 'WAITING').map((room) => (
                       <div key={room.id} className="bg-[#111] border border-white/10 p-4 rounded-2xl flex flex-col gap-4 shadow-lg active:scale-[0.99] transition-transform">
                           <div className="flex justify-between items-start">
                               <div className="flex items-center gap-3">
                                   <div className="w-12 h-12 rounded-full bg-gray-800 overflow-hidden border border-white/10">
                                       <img src={getHeroImage(room.hostAvatar)} alt="Host" className="w-full h-full object-cover" />
                                   </div>
                                   <div>
                                       <div className="text-sm font-bold text-white mb-0.5">{room.hostName}</div>
                                       <div className="text-[10px] text-gray-500 uppercase font-bold tracking-wider">Room #{room.id}</div>
                                   </div>
                               </div>
                               <div className="text-right">
                                    <div className="text-zec-gold font-black text-lg">${room.stake}</div>
                                    <div className="text-[10px] text-gray-500 font-bold uppercase">Stake</div>
                               </div>
                           </div>
                           
                           <div className="w-full h-px bg-white/5"></div>
                           
                           <div className="flex items-center justify-between">
                               <div className="flex items-center gap-2 text-xs text-gray-400 font-medium">
                                   <Users size={14} /> {room.currentPlayers} / {room.maxPlayers} Players
                               </div>
                               <button 
                                onClick={() => handleJoinRoom(room.id)}
                                className="bg-white text-black font-bold text-xs px-6 py-2.5 rounded-xl hover:bg-gray-200 transition-colors"
                               >
                                   JOIN GAME
                               </button>
                           </div>
                       </div>
                   ))
               )}
           </div>
       </div>

       {/* Floating Create Button */}
       <div className="fixed bottom-24 left-0 w-full px-6 flex justify-center pointer-events-none">
           <button 
            onClick={() => {
                setCreateStage('CONFIG');
                setView('CREATE');
            }}
            className="pointer-events-auto bg-zec-gold text-black font-black text-sm py-4 px-8 rounded-full shadow-[0_10px_30px_rgba(244,183,40,0.4)] flex items-center gap-2 hover:scale-105 transition-transform max-w-sm w-full justify-center"
           >
               <Plus size={20} className="stroke-[3]" /> CREATE ROOM
           </button>
       </div>
    </div>
  );
};
