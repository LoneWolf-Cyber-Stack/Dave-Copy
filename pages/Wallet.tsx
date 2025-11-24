
import { useState } from 'react';
import { useStore } from '../context/Store';
import { Copy, ArrowDownLeft, ArrowUpRight, History, AlertCircle, XCircle, Eye, EyeOff } from 'lucide-react';

export const Wallet = () => {
  const { user, transactions, deposit, withdraw, hideBalance, toggleHideBalance } = useStore();
  const [showDeposit, setShowDeposit] = useState(false);
  const [showWithdraw, setShowWithdraw] = useState(false);
  const [amount, setAmount] = useState('');
  const [loading, setLoading] = useState(false);
  
  const STATIC_ADDRESS = "t1ZtQLewyqFaedUiGEJSVMWqyKQyjEkXrSE";

  const handleCopy = () => {
    navigator.clipboard.writeText(STATIC_ADDRESS);
    alert("Address copied!");
  };

  const handleDeposit = async () => {
    setLoading(true);
    // Mock deposit of random amount between 1 and 10
    const randomAmt = Math.floor(Math.random() * 10) + 1;
    await deposit(randomAmt);
    setLoading(false);
    setShowDeposit(false);
    setAmount('');
  };

  const handleWithdraw = async () => {
    if (!amount) return;
    setLoading(true);
    const success = await withdraw(parseFloat(amount));
    if (!success) alert("Withdrawal failed or insufficient funds.");
    setLoading(false);
    setShowWithdraw(false);
    setAmount('');
  };

  return (
    <div className="p-6 pt-8 h-full">
        <h1 className="text-2xl font-bold mb-6">Wallet</h1>

        {/* Balance Card */}
        <div className="glass-panel p-8 rounded-3xl mb-6 text-center relative overflow-hidden group">
            <div className="absolute inset-0 bg-gradient-to-b from-zec-gold/10 to-transparent opacity-50"></div>
            <div className="relative z-10">
                <div className="flex items-center justify-center gap-2 mb-2">
                     <p className="text-gray-400 text-xs uppercase tracking-widest">Total Balance</p>
                     <button 
                        onClick={toggleHideBalance} 
                        className="text-gray-500 hover:text-white transition-colors"
                     >
                         {hideBalance ? <EyeOff size={14}/> : <Eye size={14}/>}
                     </button>
                </div>
                
                {hideBalance ? (
                     <h2 className="text-4xl font-black text-white mb-1 tracking-widest blur-sm select-none opacity-50">
                        ****
                     </h2>
                ) : (
                    <h2 className="text-4xl font-black text-white mb-1">
                        {user?.balance.toFixed(4)} <span className="text-zec-gold">ZEC</span>
                    </h2>
                )}
                
                {!hideBalance && <p className="text-gray-500 text-xs">≈ ${(user?.balance || 0 * 30).toFixed(2)} USD</p>}
            </div>
        </div>

        {/* Actions */}
        <div className="grid grid-cols-2 gap-4 mb-8">
            <button 
                onClick={() => setShowDeposit(true)}
                className="bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl p-4 flex flex-col items-center gap-2 transition-all active:scale-95"
            >
                <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center text-green-500">
                    <ArrowDownLeft size={20} />
                </div>
                <span className="font-bold text-sm">Deposit</span>
            </button>
            <button 
                onClick={() => {
                    if(!user?.isVerified) alert("Must verify account first!");
                    else setShowWithdraw(true);
                }}
                className={`bg-white/5 hover:bg-white/10 border border-white/10 rounded-2xl p-4 flex flex-col items-center gap-2 transition-all active:scale-95 ${!user?.isVerified ? 'opacity-50' : ''}`}
            >
                <div className="w-10 h-10 rounded-full bg-red-500/20 flex items-center justify-center text-red-500">
                    <ArrowUpRight size={20} />
                </div>
                <span className="font-bold text-sm">Withdraw</span>
            </button>
        </div>

        {/* History */}
        <div>
            <div className="flex items-center gap-2 mb-4 text-gray-400">
                <History size={16} />
                <span className="text-xs font-bold uppercase">Transaction History</span>
            </div>
            
            <div className="space-y-3">
                {transactions.length === 0 ? (
                    <p className="text-center text-gray-600 text-sm py-8">No transactions yet.</p>
                ) : (
                    transactions.map(tx => (
                        <div key={tx.id} className="glass p-4 rounded-xl flex justify-between items-center">
                            <div className="flex items-center gap-3">
                                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${tx.amount > 0 ? 'bg-green-500/10 text-green-500' : 'bg-red-500/10 text-red-500'}`}>
                                    {tx.amount > 0 ? <ArrowDownLeft size={14} /> : <ArrowUpRight size={14} />}
                                </div>
                                <div>
                                    <p className="text-sm font-bold text-white">{tx.type.replace('_', ' ')}</p>
                                    <p className="text-[10px] text-gray-500">{new Date(tx.date).toLocaleDateString()}</p>
                                </div>
                            </div>
                            <div className="text-right">
                                <p className={`font-mono text-sm font-bold ${tx.amount > 0 ? 'text-green-400' : 'text-white'}`}>
                                    {tx.amount > 0 ? '+' : ''}{tx.amount.toFixed(4)} ZEC
                                </p>
                                <span className="text-[10px] px-2 py-0.5 rounded bg-white/5 text-gray-400">{tx.status}</span>
                            </div>
                        </div>
                    ))
                )}
            </div>
        </div>

        {/* Deposit Modal */}
        {showDeposit && (
            <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in duration-200">
                <div className="bg-[#111] w-full max-w-sm rounded-3xl border border-white/10 flex flex-col max-h-[85vh]">
                    <div className="overflow-y-auto p-6 pb-48 custom-scrollbar">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-xl font-bold">Deposit ZEC</h3>
                            <button onClick={() => setShowDeposit(false)} className="text-gray-500 hover:text-white">
                                <XCircle size={24} />
                            </button>
                        </div>
                        
                        <div className="bg-white p-4 rounded-xl mb-4 flex justify-center">
                             {/* Placeholder QR Code */}
                             <div className="w-48 h-48 bg-gray-200 grid grid-cols-6 grid-rows-6 gap-1 p-2">
                                {[...Array(36)].map((_,i) => <div key={i} className={`bg-black ${Math.random() > 0.5 ? 'opacity-100' : 'opacity-0'}`}></div>)}
                             </div>
                        </div>
                        <p className="text-xs text-gray-400 mb-2">Send ZEC to this address:</p>
                        <div className="bg-black/50 p-3 rounded-xl flex items-center justify-between gap-2 mb-6 border border-white/5">
                            <code className="text-[10px] text-gray-300 break-all">{STATIC_ADDRESS}</code>
                            <button onClick={handleCopy} className="text-zec-gold hover:text-white"><Copy size={16}/></button>
                        </div>
                        
                        {/* DISCLAIMER */}
                        <div className="bg-red-900/20 border border-red-500/50 p-4 rounded-xl mb-4 flex gap-3 items-start animate-pulse">
                            <AlertCircle className="text-red-500 shrink-0 mt-0.5" size={18} />
                            <div className="text-left">
                                <p className="text-[11px] font-bold text-red-400 uppercase tracking-wider mb-1">Memo Required</p>
                                <p className="text-[11px] text-gray-300 leading-relaxed">
                                    You <span className="text-white font-bold">MUST</span> include your Player ID <span className="font-mono text-zec-gold bg-white/5 px-1.5 py-0.5 rounded border border-white/10">{user?.playerId}</span> in the transaction memo/note field. 
                                </p>
                                <p className="text-[10px] text-red-400 mt-1 italic">Funds sent without a memo cannot be credited.</p>
                            </div>
                        </div>

                        <div className="flex gap-3">
                            <button onClick={() => setShowDeposit(false)} className="flex-1 py-3 rounded-xl font-bold text-sm bg-white/5 hover:bg-white/10 text-gray-300">Close</button>
                            <button onClick={handleDeposit} disabled={loading} className="flex-1 py-3 rounded-xl font-bold text-sm bg-zec-gold text-black hover:bg-yellow-400 shadow-lg shadow-yellow-500/20">
                               {loading ? 'Verifying...' : 'I Have Sent It'}
                            </button>
                        </div>
                    </div>
                </div>
            </div>
        )}

        {/* Withdraw Modal */}
        {showWithdraw && (
             <div className="fixed inset-0 z-[100] flex items-end sm:items-center justify-center bg-black/80 backdrop-blur-sm p-4 animate-in fade-in duration-200">
                <div className="bg-[#111] w-full max-w-sm rounded-3xl border border-white/10 flex flex-col max-h-[85vh]">
                    <div className="overflow-y-auto p-6 pb-48 custom-scrollbar">
                        <div className="flex justify-between items-center mb-4">
                            <h3 className="text-xl font-bold">Withdraw ZEC</h3>
                            <button onClick={() => setShowWithdraw(false)} className="text-gray-500 hover:text-white">
                                <XCircle size={24} />
                            </button>
                        </div>

                        <input 
                            type="number" 
                            placeholder="Amount" 
                            value={amount}
                            onChange={e => setAmount(e.target.value)}
                            className="w-full bg-black border border-white/10 rounded-xl p-3 mb-4 text-white focus:border-zec-gold outline-none"
                        />
                        <input 
                            type="text" 
                            placeholder="Destination Address" 
                            className="w-full bg-black border border-white/10 rounded-xl p-3 mb-6 text-white focus:border-zec-gold outline-none"
                        />
                        <div className="flex gap-3">
                            <button onClick={() => setShowWithdraw(false)} className="flex-1 py-3 rounded-xl font-bold text-sm bg-white/5 text-gray-300">Cancel</button>
                            <button onClick={handleWithdraw} disabled={loading} className="flex-1 py-3 rounded-xl font-bold text-sm bg-zec-gold text-black">
                                {loading ? 'Processing...' : 'Confirm Withdraw'}
                            </button>
                        </div>
                    </div>
                </div>
             </div>
        )}
    </div>
  );
};
