
import { useState, useEffect, useRef } from 'react';
import { useStore } from '../context/Store';
import { ChatMessage } from '../types';
import { useNavigate } from 'react-router-dom';
import { XCircle, Timer as TimerIcon, Send, Check, X, Keyboard, MessageSquare } from 'lucide-react';

const ITEMS = [
  { name: 'Woman', img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80' },
  { name: 'Man', img: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=800&q=80' },
  { name: 'Dog', img: 'https://images.unsplash.com/photo-1543466835-00a7907e9de1?auto=format&fit=crop&w=800&q=80' },
  { name: 'Cat', img: 'https://images.unsplash.com/photo-1514888286974-6c03e2ca1dba?auto=format&fit=crop&w=800&q=80' },
  { name: 'Cow', img: 'https://images.unsplash.com/photo-1527153857715-3908f2bae5e8?auto=format&fit=crop&w=800&q=80' },
  { name: 'Table', img: 'https://images.unsplash.com/photo-1577140917170-285929fb55b7?auto=format&fit=crop&w=800&q=80' },
  { name: 'Fan', img: 'https://images.unsplash.com/photo-1618524451736-22a45d0705a9?auto=format&fit=crop&w=800&q=80' },
  { name: 'House', img: 'https://images.unsplash.com/photo-1570129477492-45c003edd2be?auto=format&fit=crop&w=800&q=80' },
  { name: 'Car', img: 'https://images.unsplash.com/photo-1568605114967-8130f3a36994?auto=format&fit=crop&w=800&q=80' },
  { name: 'Tree', img: 'https://images.unsplash.com/photo-1513836279014-a89f7a76ae86?auto=format&fit=crop&w=800&q=80' },
  { name: 'Bird', img: 'https://images.unsplash.com/photo-1452570053594-1b985d6ea218?auto=format&fit=crop&w=800&q=80' },
  { name: 'Book', img: 'https://images.unsplash.com/photo-1544716278-ca5e3f4abd8c?auto=format&fit=crop&w=800&q=80' }
];

const ROUND_TIME = 200; // 20.0 seconds
const TOTAL_ROUNDS = 10;
const MAX_ATTEMPTS = 3;

export const PlayRush = () => {
  const { user, activeGame, endGame } = useStore();
  const navigate = useNavigate();
  
  const [questions, setQuestions] = useState<typeof ITEMS>([]);
  const [currentRound, setCurrentRound] = useState(0);
  const [timer, setTimer] = useState(ROUND_TIME); 
  const [attempts, setAttempts] = useState(0);
  
  // Game States
  const [gameState, setGameState] = useState<'PLAYING' | 'ROUND_OVER' | 'FINISHED'>('PLAYING');
  const [chatLog, setChatLog] = useState<ChatMessage[]>([]);
  
  // Scores
  const [myScore, setMyScore] = useState(0);
  const [opponentScore, setOpponentScore] = useState(0);
  const [winnerName, setWinnerName] = useState<string | null>(null);

  const [userInput, setUserInput] = useState('');
  const chatEndRef = useRef<HTMLDivElement>(null);
  const inputRef = useRef<HTMLInputElement>(null);

  // Initialize
  useEffect(() => {
    if (!activeGame) {
        navigate('/games');
        return;
    }
    // Shuffle and pick 10 items
    const shuffled = [...ITEMS].sort(() => Math.random() - 0.5).slice(0, 10);
    setQuestions(shuffled);
    
    // Initial System Message
    addLog('System', `Game Started! Race to 10 points.`, false);
  }, [activeGame, navigate]);

  // Scroll to bottom of chat
  useEffect(() => {
      chatEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  }, [chatLog]);

  // Timer Logic
  useEffect(() => {
    if (gameState !== 'PLAYING') return;

    const interval = setInterval(() => {
      setTimer((prev) => {
        if (prev <= 1) {
          handleTimeout();
          return 0;
        }
        return prev - 1;
      });
    }, 100);

    return () => clearInterval(interval);
  }, [currentRound, gameState]);

  // Opponent AI Simulation
  useEffect(() => {
      if (gameState !== 'PLAYING') return;

      // Random delay for opponent action
      const actionDelay = Math.random() * 3000 + 2000; // 2-5 seconds
      
      const timeout = setTimeout(() => {
          if (gameState !== 'PLAYING') return;

          const currentQ = questions[currentRound];
          const shouldWin = Math.random() > 0.4; // 60% chance to guess right eventually
          
          if (shouldWin && timer < 150) { // Only guess right if some time passed
               handleOpponentGuess(currentQ.name);
          } else {
               // Guess wrong word
               const wrongWords = ['Thing', 'Object', 'Animal', 'Nature', 'Red', 'Blue'];
               const randomWrong = wrongWords[Math.floor(Math.random() * wrongWords.length)];
               handleOpponentGuess(randomWrong);
          }
      }, actionDelay);

      return () => clearTimeout(timeout);
  }, [currentRound, gameState, timer]);

  const addLog = (sender: string, text: string, isCorrect: boolean) => {
      setChatLog(prev => [...prev, {
          id: Math.random().toString(),
          sender,
          text,
          isCorrect,
          timestamp: Date.now()
      }]);
  };

  const handleTimeout = () => {
      addLog('System', `Time's up! No points awarded.`, false);
      nextRound();
  };

  const nextRound = () => {
      setGameState('ROUND_OVER');
      setTimeout(() => {
          if (currentRound < TOTAL_ROUNDS - 1) {
              setCurrentRound(prev => prev + 1);
              setTimer(ROUND_TIME);
              setAttempts(0);
              setUserInput('');
              setGameState('PLAYING');
              // Focus input
              setTimeout(() => inputRef.current?.focus(), 100);
          } else {
              finishGame();
          }
      }, 2000);
  };

  const handleOpponentGuess = (guess: string) => {
      const currentQ = questions[currentRound];
      const isCorrect = guess.toLowerCase() === currentQ.name.toLowerCase();
      
      addLog('Rival', guess, isCorrect);

      if (isCorrect) {
          setOpponentScore(prev => prev + 1);
          setWinnerName('Rival');
          setGameState('ROUND_OVER'); // Pause game immediately on win
          setTimeout(nextRound, 1500); // Wait bit before next round logic fires via nextRound
      }
  };

  const handleSubmit = () => {
    if (gameState !== 'PLAYING' || !userInput.trim()) return;
    
    if (attempts >= MAX_ATTEMPTS) {
        addLog('System', 'Max attempts reached!', false);
        return;
    }

    const currentQ = questions[currentRound];
    const isCorrect = userInput.trim().toLowerCase() === currentQ.name.toLowerCase();
    
    addLog(user?.username || 'You', userInput, isCorrect);
    setAttempts(prev => prev + 1);
    setUserInput('');

    if (isCorrect) {
        setMyScore(prev => prev + 1);
        setWinnerName(user?.username || 'You');
        setGameState('ROUND_OVER');
        setTimeout(nextRound, 1500);
    } else {
        // Just clear input, game continues unless max attempts
        if (attempts + 1 >= MAX_ATTEMPTS) {
            // Disable input essentially
        }
    }
  };

  const finishGame = () => {
      setGameState('FINISHED');
      const isWin = myScore > opponentScore;
      
      setTimeout(() => {
        const pot = activeGame ? activeGame.stake * activeGame.maxPlayers * 0.9 : 0;
        endGame(isWin, pot);
      }, 3000);
  };

  if (!questions[currentRound]) return null;

  return (
    <div className="min-h-screen flex flex-col p-4 pb-0 relative overflow-hidden">
       {/* Ambient Background */}
       <div className="absolute top-0 left-0 w-full h-1/2 bg-zec-gold/5 blur-[100px] pointer-events-none"></div>

       {/* Header */}
       <div className="relative z-10 flex justify-between items-center mb-4">
           <div className={`flex items-center gap-2 font-mono font-bold text-xl transition-colors ${timer < 50 ? 'text-red-500 animate-pulse' : 'text-zec-gold'}`}>
                <TimerIcon size={20} />
                {(timer / 10).toFixed(1)}s
           </div>
           <div className="flex gap-1 items-center bg-black/40 px-3 py-1 rounded-full border border-white/10">
               <span className="text-xs text-gray-400 font-bold uppercase mr-2">Round</span>
               <span className="text-white font-bold">{currentRound + 1}/{TOTAL_ROUNDS}</span>
           </div>
           <button onClick={() => navigate('/games')}><XCircle className="text-gray-600 hover:text-white" /></button>
       </div>

       {/* Scoreboard */}
       <div className="relative z-10 flex justify-between px-4 mb-4">
            <div className="text-center">
                <p className="text-[10px] text-gray-500 font-bold uppercase">You</p>
                <p className="text-3xl font-black text-white">{myScore}</p>
            </div>
            <div className="text-center">
                <p className="text-[10px] text-gray-500 font-bold uppercase">Rival</p>
                <p className="text-3xl font-black text-gray-400">{opponentScore}</p>
            </div>
       </div>

       {/* Main Content Area */}
       {!gameState.includes('FINISHED') && (
         <div className="flex-1 flex flex-col items-center w-full max-w-sm mx-auto relative">
              
              {/* Image Container */}
              <div className="w-full aspect-square bg-gray-900 rounded-3xl overflow-hidden mb-4 border border-white/10 relative shadow-2xl group shrink-0">
                  <img 
                    src={questions[currentRound].img} 
                    alt="Identify this" 
                    className={`w-full h-full object-cover transition-all duration-300 ${gameState === 'ROUND_OVER' ? 'blur-sm brightness-50' : ''}`} 
                  />
                  
                  {gameState === 'ROUND_OVER' && winnerName && (
                      <div className="absolute inset-0 flex flex-col items-center justify-center animate-in zoom-in">
                           <div className="w-16 h-16 rounded-full bg-green-500 flex items-center justify-center mb-2 shadow-[0_0_30px_rgba(34,197,94,0.5)]">
                                <Check size={32} className="text-black stroke-[4]" />
                           </div>
                           <h3 className="text-xl font-black text-white uppercase tracking-widest">{winnerName} Won!</h3>
                           <p className="text-zec-gold font-bold">{questions[currentRound].name}</p>
                      </div>
                  )}
              </div>

              {/* Chat Log Overlay */}
              <div className="w-full flex-1 min-h-0 bg-black/40 border border-white/5 rounded-2xl mb-4 p-3 overflow-y-auto custom-scrollbar flex flex-col gap-2 relative">
                   <div className="sticky top-0 z-10 bg-black/80 backdrop-blur-sm pb-2 border-b border-white/5 mb-1 flex items-center gap-2">
                       <MessageSquare size={12} className="text-gray-500"/>
                       <span className="text-[10px] font-bold text-gray-500 uppercase">Live Activity</span>
                   </div>
                   
                   {chatLog.map((msg) => (
                       <div key={msg.id} className={`text-xs p-2 rounded-lg flex justify-between items-center animate-in slide-in-from-bottom-2 ${msg.isCorrect ? 'bg-green-500/20 border border-green-500/30 text-green-200' : 'bg-white/5 text-gray-300'}`}>
                           <div>
                               <span className="font-bold opacity-70 mr-2">{msg.sender}:</span>
                               <span className={msg.isCorrect ? 'font-bold text-white shadow-green-500 drop-shadow-[0_0_5px_rgba(34,197,94,0.8)]' : ''}>{msg.text}</span>
                           </div>
                           {msg.isCorrect && <Check size={12} className="text-green-400" />}
                       </div>
                   ))}
                   <div ref={chatEndRef}></div>
              </div>

              {/* Input Area */}
              <div className="w-full pb-4">
                  <div className="relative flex items-center gap-2">
                    <div className="relative flex-1">
                        <input
                            ref={inputRef}
                            type="text"
                            value={userInput}
                            onChange={(e) => setUserInput(e.target.value)}
                            onKeyDown={(e) => e.key === 'Enter' && handleSubmit()}
                            disabled={gameState !== 'PLAYING' || attempts >= MAX_ATTEMPTS}
                            placeholder={attempts >= MAX_ATTEMPTS ? "Out of attempts" : "Type answer..."}
                            className="w-full bg-black border border-white/20 rounded-xl py-4 pl-4 pr-4 text-sm font-bold text-white placeholder-gray-600 focus:outline-none focus:border-zec-gold transition-all disabled:opacity-50"
                            autoComplete="off"
                        />
                        <span className="absolute right-3 top-1/2 -translate-y-1/2 text-[10px] text-gray-500 font-mono">
                            {MAX_ATTEMPTS - attempts} left
                        </span>
                    </div>
                    <button 
                        onClick={() => handleSubmit()}
                        disabled={gameState !== 'PLAYING' || !userInput.trim() || attempts >= MAX_ATTEMPTS}
                        className="bg-zec-gold text-black p-4 rounded-xl hover:bg-yellow-400 active:scale-95 transition-all disabled:opacity-50"
                    >
                        <Send size={20} />
                    </button>
                  </div>
              </div>
         </div>
       )}

       {/* Final Result */}
       {gameState === 'FINISHED' && (
           <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/95 backdrop-blur-xl animate-in zoom-in duration-300">
               <div className="text-center p-8 w-full max-w-md">
                   <h1 className={`text-6xl font-black mb-2 tracking-tighter ${myScore > opponentScore ? 'text-transparent bg-clip-text bg-gradient-to-b from-zec-gold to-yellow-600' : 'text-red-500'}`}>
                       {myScore > opponentScore ? 'VICTORY' : 'DEFEAT'}
                   </h1>
                   
                   <div className="flex justify-center gap-12 text-sm my-8">
                        <div className="text-center bg-[#111] p-4 rounded-2xl border border-white/10">
                            <span className="block text-[10px] text-gray-500 uppercase tracking-widest mb-1">Your Score</span>
                            <span className="text-4xl text-white font-black">{myScore}</span>
                        </div>
                        <div className="text-center bg-[#111] p-4 rounded-2xl border border-white/10">
                            <span className="block text-[10px] text-gray-500 uppercase tracking-widest mb-1">Rival</span>
                            <span className="text-4xl text-gray-500 font-black">{opponentScore}</span>
                        </div>
                   </div>

                   <p className="text-gray-300 mb-10 text-lg font-medium">
                       {myScore > opponentScore ? (
                          <span>You won <span className="text-zec-gold font-bold text-2xl">{(activeGame?.stake || 0) * (activeGame?.maxPlayers || 1) * 0.9} ZEC</span></span>
                       ) : (
                          'Better luck next time.'
                       )}
                   </p>
                   
                   <div className="w-full py-4 bg-white/5 rounded-2xl text-gray-500 text-xs animate-pulse">
                       Redirecting to lobby...
                   </div>
               </div>
           </div>
       )}
    </div>
  );
};
