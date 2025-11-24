
import { useState, useEffect } from 'react';
import { useStore } from '../context/Store';
import { useNavigate } from 'react-router-dom';
import { XCircle } from 'lucide-react';

// Icons for cards
const ICONS = ['⚡', '💎', '🚀', '🌙', '🔥', '⭐', '🛡️', '🗝️', '🎵', '👁️', '🎲', '🎯'];

interface Card {
  id: number;
  content: string;
  isFlipped: boolean;
  isMatched: boolean;
}

export const PlayMemory = () => {
  const { activeGame, endGame } = useStore();
  const navigate = useNavigate();
  
  const [cards, setCards] = useState<Card[]>([]);
  const [flippedCards, setFlippedCards] = useState<number[]>([]);
  const [timeLeft, setTimeLeft] = useState(60);
  const [gameOver, setGameOver] = useState(false);
  const [result, setResult] = useState<'WIN' | 'LOSE' | null>(null);

  useEffect(() => {
    if (!activeGame) {
        navigate('/games');
        return;
    }
    initializeGame();
  }, []);

  // Timer Logic
  useEffect(() => {
    if (gameOver) return;
    const timer = setInterval(() => {
      setTimeLeft((prev) => {
        if (prev <= 1) {
          clearInterval(timer);
          handleGameOver(false);
          return 0;
        }
        return prev - 1;
      });
    }, 1000);
    return () => clearInterval(timer);
  }, [gameOver]);

  const initializeGame = () => {
    // 24 cards (12 pairs) + 1 center bonus
    const pairs = [...ICONS, ...ICONS];
    // Shuffle
    const shuffled = pairs.sort(() => Math.random() - 0.5).map((content, index) => ({
      id: index,
      content,
      isFlipped: false,
      isMatched: false
    }));
    
    // Insert bonus card in middle (index 12 for 5x5 grid of 25 items)
    const centerCard = { id: 999, content: 'ZEC', isFlipped: true, isMatched: true };
    shuffled.splice(12, 0, centerCard);
    
    setCards(shuffled);
  };

  const handleCardClick = (id: number) => {
    if (gameOver) return;
    // Ignore if center card, already matched, or already flipped
    const card = cards.find(c => c.id === id);
    if (card?.isMatched || card?.isFlipped || flippedCards.length >= 2 || id === 999) return;

    // Flip card
    const newCards = cards.map(c => c.id === id ? { ...c, isFlipped: true } : c);
    setCards(newCards);
    setFlippedCards([...flippedCards, id]);

    if (flippedCards.length === 1) {
      // Check match
      const firstId = flippedCards[0];
      const firstCard = cards.find(c => c.id === firstId);
      
      if (firstCard && firstCard.content === card?.content) {
        // Match!
        setTimeout(() => {
          setCards(prev => prev.map(c => (c.id === id || c.id === firstId) ? { ...c, isMatched: true } : c));
          setFlippedCards([]);
          checkWin(newCards);
        }, 500);
      } else {
        // No Match
        setTimeout(() => {
          setCards(prev => prev.map(c => (c.id === id || c.id === firstId) ? { ...c, isFlipped: false } : c));
          setFlippedCards([]);
        }, 1000);
      }
    }
  };

  const checkWin = (currentCards: Card[]) => {
    const allMatched = currentCards.every(c => c.isMatched);
    if (allMatched) {
      handleGameOver(true);
    }
  };

  const handleGameOver = (won: boolean) => {
    setGameOver(true);
    setResult(won ? 'WIN' : 'LOSE');
    const pot = activeGame ? activeGame.stake * activeGame.maxPlayers * 0.9 : 0;
    
    // Delay to show result UI
    setTimeout(() => {
        endGame(won, pot);
    }, 2000);
  };

  return (
    <div className="min-h-screen flex flex-col p-4">
       <div className="flex justify-between items-center mb-6">
           <div className="text-xl font-mono font-bold text-zec-gold">{timeLeft}s</div>
           <div className="text-xs uppercase tracking-widest text-gray-400">Picture Match</div>
           <button onClick={() => navigate('/games')}><XCircle className="text-gray-600" /></button>
       </div>

       <div className="flex-1 flex items-center justify-center">
           <div className="grid grid-cols-5 gap-2 w-full max-w-sm aspect-square">
               {cards.map((card) => (
                   <button
                       key={card.id}
                       onClick={() => handleCardClick(card.id)}
                       className={`relative w-full h-full rounded-lg transition-all duration-300 transform ${card.isFlipped ? 'rotate-y-180' : ''} ${card.id === 999 ? 'bg-zec-gold shadow-[0_0_15px_rgba(244,183,40,0.5)]' : ''}`}
                   >
                       <div className={`absolute inset-0 rounded-lg flex items-center justify-center text-2xl select-none backface-hidden transition-all duration-300 ${card.isFlipped ? 'bg-[#222] border border-zec-gold' : 'bg-gradient-to-br from-gray-800 to-black border border-white/5'}`}>
                           {card.isFlipped ? card.content : ''}
                       </div>
                   </button>
               ))}
           </div>
       </div>

       {gameOver && (
           <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/90 backdrop-blur-md animate-in zoom-in duration-300">
               <div className="text-center">
                   <h1 className={`text-6xl font-black mb-4 ${result === 'WIN' ? 'text-zec-gold' : 'text-red-500'}`}>
                       {result === 'WIN' ? 'VICTORY' : 'DEFEAT'}
                   </h1>
                   <p className="text-white mb-8">
                       {result === 'WIN' ? `You won ${(activeGame?.stake || 0) * (activeGame?.maxPlayers || 1) * 0.9} ZEC` : 'Better luck next time'}
                   </p>
                   <button onClick={() => navigate('/games')} className="px-8 py-3 bg-white text-black font-bold rounded-full hover:scale-105 transition-transform">
                       Continue
                   </button>
               </div>
           </div>
       )}
    </div>
  );
};
