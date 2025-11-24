
import { useEffect, useState } from 'react';
import { useStore } from '../context/Store';
import { useNavigate } from 'react-router-dom';
import { GameType } from '../types';
import { Loader2, User, Users } from 'lucide-react';

export const GameRoom = () => {
  const { activeGame } = useStore();
  const navigate = useNavigate();
  const [countdown, setCountdown] = useState<number | null>(null);

  useEffect(() => {
    if (!activeGame) {
        navigate('/games');
        return;
    }

    // Check if room is full
    if (activeGame.currentPlayers >= activeGame.maxPlayers && activeGame.status === 'STARTING') {
        if (countdown === null) {
            setCountdown(10);
        }
    }
  }, [activeGame, navigate, countdown]);

  useEffect(() => {
      if (countdown === null || countdown === 0) {
          if (countdown === 0) {
              if (activeGame?.type === GameType.PICTURE_MATCH) {
                  navigate('/play/match');
              } else {
                  navigate('/play/rush');
              }
          }
          return;
      }

      const timer = setInterval(() => {
          setCountdown(prev => (prev !== null && prev > 0 ? prev - 1 : 0));
      }, 1000);

      return () => clearInterval(timer);
  }, [countdown, activeGame, navigate]);

  if (!activeGame) return null;

  const isFull = activeGame.currentPlayers >= activeGame.maxPlayers;

  return (
    <div className="min-h-screen flex flex-col items-center justify-center p-6 relative overflow-hidden">
         {/* Background pulsing circles */}
         <div className="absolute w-96 h-96 bg-zec-gold/5 rounded-full blur-3xl animate-pulse-slow"></div>
         
         <div className="relative z-10 w-full max-w-sm text-center">
            <div className="mb-12 relative">
                <div className={`w-32 h-32 mx-auto rounded-full border-4 ${isFull ? 'border-green-500/50' : 'border-zec-gold/30'} flex items-center justify-center relative transition-colors duration-500`}>
                    <div className={`w-24 h-24 rounded-full ${isFull ? 'bg-green-500' : 'bg-zec-gold'} flex items-center justify-center ${!isFull && 'animate-pulse'}`}>
                        {isFull ? <Users size={40} className="text-black" /> : <User size={40} className="text-black" />}
                    </div>
                    {/* Orbiting loader - Only if waiting */}
                    {!isFull && (
                        <div className="absolute inset-0 animate-spin duration-[3s]">
                            <div className="w-4 h-4 bg-white rounded-full absolute top-0 left-1/2 -translate-x-1/2 shadow-[0_0_10px_white]"></div>
                        </div>
                    )}
                </div>
                {/* Connecting Line */}
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-64 h-0.5 bg-white/10 -z-10"></div>
                
                {/* Opponent Placeholder */}
                <div className={`absolute top-1/2 right-0 translate-x-full w-32 h-32 rounded-full border-4 ${isFull ? 'border-green-500/50' : 'border-white/10'} flex items-center justify-center transition-all duration-500 ${isFull ? 'opacity-100' : 'opacity-30'}`}>
                     <User size={30} className={isFull ? "text-green-500" : "text-gray-600"} />
                </div>
            </div>

            <h2 className={`text-3xl font-bold mb-2 uppercase tracking-tight ${isFull ? 'text-green-500' : 'text-white'}`}>
                {countdown !== null 
                    ? `Starting in ${countdown}` 
                    : isFull ? 'Players Ready' : 'Waiting for Players...'}
            </h2>
            
            <p className="text-zec-gold font-mono text-sm animate-pulse mb-8">
                {activeGame.currentPlayers}/{activeGame.maxPlayers} Joined
            </p>

            {/* Waiting Tip */}
            {!isFull && (
                <div className="bg-white/5 border border-white/5 rounded-xl p-4 mb-8">
                    <p className="text-xs text-gray-400">Your room is visible in the lobby.</p>
                </div>
            )}

            <div className="mt-4 glass-panel p-6 rounded-2xl">
                <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-400">Game</span>
                    <span className="font-bold">{activeGame.type.replace('_', ' ')}</span>
                </div>
                <div className="flex justify-between text-sm mb-2">
                    <span className="text-gray-400">Stake</span>
                    <span className="font-bold text-zec-gold">${activeGame.stake}</span>
                </div>
                 <div className="flex justify-between text-sm">
                    <span className="text-gray-400">Pot</span>
                    <span className="font-bold text-green-400">${(activeGame.stake * activeGame.maxPlayers * 0.9).toFixed(2)}</span>
                </div>
            </div>
         </div>
    </div>
  );
};
