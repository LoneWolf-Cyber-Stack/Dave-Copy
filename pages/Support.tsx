
import { useState } from 'react';
import { useStore } from '../context/Store';
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, LifeBuoy, ChevronUp, ChevronDown, MessageSquare, CheckCircle, Loader2, Send } from 'lucide-react';

export const Support = () => {
  const { user } = useStore();
  const navigate = useNavigate();
  const [expandedFaq, setExpandedFaq] = useState<number | null>(null);
  const [ticketIssue, setTicketIssue] = useState('');
  const [ticketDesc, setTicketDesc] = useState('');
  const [ticketStatus, setTicketStatus] = useState<'IDLE' | 'SUBMITTING' | 'SUCCESS'>('IDLE');

  const handleSupportSubmit = () => {
      if (!ticketIssue.trim() || !ticketDesc.trim()) return;
      
      setTicketStatus('SUBMITTING');
      setTimeout(() => {
          setTicketStatus('SUCCESS');
          setTicketIssue('');
          setTicketDesc('');
      }, 1500);
  };

  const faqs = [
      { q: "How do I deposit ZEC?", a: "Go to your Wallet page, click Deposit, and send ZEC to the provided address. Don't forget to include your Player ID in the memo." },
      { q: "Deposit not showing?", a: "Check that you included your Memo ID. Transactions take ~10 mins." },
      { q: "Is this platform anonymous?", a: "Yes. We only require a Player ID. No email or personal data is stored." },
      { q: "Game froze?", a: "Stakes are automatically refunded if server detects a crash." },
      { q: "How to withdraw?", a: "Go to Wallet > Withdraw. Min limit: 0.1 ZEC." },
      { q: "When do I get paid?", a: "Winnings are credited to your internal balance immediately. Withdrawals are processed within 10-20 minutes depending on block times." },
      { q: "What is the platform fee?", a: "We take a 10% fee on PvP pots to maintain servers and development." }
  ];

  return (
    <div className="p-6 pt-8 pb-24 min-h-screen">
      <header className="flex items-center gap-4 mb-8">
           <button onClick={() => navigate('/profile')} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-white/10 transition-colors">
               <ChevronLeft size={20} />
           </button>
           <div>
               <h1 className="text-2xl font-black text-white">Support Center</h1>
               <p className="text-xs text-gray-500 font-bold uppercase tracking-widest">Help & FAQ</p>
           </div>
      </header>

      <div className="space-y-8">
          {/* FAQ Section */}
          <div className="animate-in slide-in-from-bottom-4 duration-500">
                <h4 className="text-sm font-bold text-zec-gold uppercase tracking-wider mb-4 flex items-center gap-2">
                    <LifeBuoy size={16} /> FAQ
                </h4>
                <div className="space-y-2">
                    {faqs.map((faq, idx) => (
                        <div key={idx} className="bg-white/5 rounded-xl overflow-hidden border border-white/5">
                            <button 
                                onClick={() => setExpandedFaq(expandedFaq === idx ? null : idx)}
                                className="w-full px-4 py-4 flex justify-between items-center text-left hover:bg-white/5 transition-colors"
                            >
                                <span className="text-xs font-bold text-gray-200 pr-4">{faq.q}</span>
                                {expandedFaq === idx ? <ChevronUp size={14} className="text-zec-gold shrink-0"/> : <ChevronDown size={14} className="text-gray-500 shrink-0"/>}
                            </button>
                            {expandedFaq === idx && (
                                <div className="px-4 pb-4 pt-0 text-[11px] text-gray-400 leading-relaxed border-t border-white/5 mt-2 pt-3">
                                    {faq.a}
                                </div>
                            )}
                        </div>
                    ))}
                </div>
          </div>

          <div className="w-full h-px bg-white/10"></div>

          {/* Support Ticket Section */}
          <div className="animate-in slide-in-from-bottom-8 duration-700 delay-100">
                <h4 className="text-sm font-bold text-zec-gold uppercase tracking-wider mb-4 flex items-center gap-2">
                    <MessageSquare size={16} /> Submit Ticket
                </h4>

                {ticketStatus === 'SUCCESS' ? (
                    <div className="bg-green-500/10 border border-green-500/20 p-8 rounded-2xl text-center animate-in zoom-in">
                        <div className="w-16 h-16 bg-green-500/20 rounded-full flex items-center justify-center mx-auto mb-4 text-green-500 shadow-[0_0_20px_rgba(34,197,94,0.3)]">
                            <CheckCircle size={32} />
                        </div>
                        <h3 className="font-bold text-white text-xl mb-2">Ticket Submitted</h3>
                        <p className="text-xs text-gray-400 mb-6 leading-relaxed max-w-xs mx-auto">
                            Your request has been received. Our support team will investigate and send a notification to your inbox within 24 hours.
                        </p>
                        <button onClick={() => setTicketStatus('IDLE')} className="text-xs font-bold text-black bg-zec-gold px-6 py-3 rounded-xl hover:bg-yellow-400 transition-colors">
                            Submit Another Issue
                        </button>
                    </div>
                ) : (
                    <div className="space-y-4 glass-panel p-6 rounded-2xl">
                        <div>
                            <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wide mb-1.5 block">Ticket Reference</label>
                            <input 
                                type="text" 
                                value={`ticket-#${user?.playerId || '000000'}`}
                                disabled
                                className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-3 text-xs font-mono text-gray-400 cursor-not-allowed select-none"
                            />
                        </div>

                        <div>
                            <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wide mb-1.5 block">The Issue</label>
                            <input 
                                type="text" 
                                value={ticketIssue}
                                onChange={(e) => setTicketIssue(e.target.value)}
                                placeholder="Brief summary of the problem"
                                className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:border-zec-gold outline-none focus:ring-1 focus:ring-zec-gold/50 transition-all"
                            />
                        </div>

                        <div>
                            <label className="text-[10px] font-bold text-gray-500 uppercase tracking-wide mb-1.5 block">Description</label>
                            <textarea 
                                value={ticketDesc}
                                onChange={(e) => setTicketDesc(e.target.value)}
                                placeholder="Please describe what happened in detail..."
                                rows={5}
                                className="w-full bg-black/50 border border-white/10 rounded-xl px-4 py-3 text-sm text-white focus:border-zec-gold outline-none focus:ring-1 focus:ring-zec-gold/50 resize-none transition-all"
                            />
                        </div>

                        <button 
                            onClick={handleSupportSubmit}
                            disabled={!ticketIssue.trim() || !ticketDesc.trim() || ticketStatus === 'SUBMITTING'}
                            className="w-full py-4 rounded-xl bg-zec-gold text-black font-bold text-sm hover:bg-yellow-400 hover:scale-[1.02] active:scale-[0.98] transition-all disabled:opacity-50 disabled:cursor-not-allowed disabled:hover:scale-100 flex items-center justify-center gap-2 shadow-lg shadow-yellow-500/20"
                        >
                            {ticketStatus === 'SUBMITTING' ? (
                                <><Loader2 size={18} className="animate-spin" /> Sending...</>
                            ) : (
                                <><Send size={18} /> Submit Ticket</>
                            )}
                        </button>
                    </div>
                )}
          </div>
      </div>
    </div>
  );
};
