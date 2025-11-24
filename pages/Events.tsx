
import { useNavigate } from 'react-router-dom';
import { ChevronLeft, Calendar, Trophy, Clock, MapPin, Users } from 'lucide-react';

export const Events = () => {
  const navigate = useNavigate();

  const EVENTS = [
      {
          id: 1,
          title: "Speed Rush Championship",
          date: "Oct 15, 2023",
          pool: "$2,000 ZEC",
          status: "UPCOMING",
          image: "https://images.unsplash.com/photo-1511512578047-dfb367046420?auto=format&fit=crop&w=800&q=80"
      },
      {
          id: 2,
          title: "Memory Master Weekly",
          date: "Every Sunday",
          pool: "$500 ZEC",
          status: "RECURRING",
          image: "https://images.unsplash.com/photo-1614741118881-1e4215895a69?auto=format&fit=crop&w=800&q=80"
      },
      {
          id: 3,
          title: "Beta Tester Showdown",
          date: "Sep 20, 2023",
          pool: "$1,000 ZEC",
          status: "COMPLETED",
          image: "https://images.unsplash.com/photo-1550745165-9bc0b252726f?auto=format&fit=crop&w=800&q=80"
      }
  ];

  return (
    <div className="p-6 pt-8 pb-32 min-h-screen">
      <header className="flex items-center gap-4 mb-8">
           <button onClick={() => navigate('/')} className="w-10 h-10 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-white/10 transition-colors">
               <ChevronLeft size={20} />
           </button>
           <div>
               <h1 className="text-2xl font-black text-white">Events</h1>
               <p className="text-xs text-gray-500 font-bold uppercase tracking-widest">Tournaments & Cups</p>
           </div>
      </header>

      <div className="space-y-6">
          {EVENTS.map((event) => (
              <div key={event.id} className="glass-panel rounded-3xl overflow-hidden group">
                  <div className="h-32 relative">
                      <img src={event.image} alt={event.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
                      <div className="absolute inset-0 bg-gradient-to-t from-black via-black/50 to-transparent"></div>
                      <div className="absolute bottom-4 left-4">
                          <span className={`text-[10px] font-black uppercase px-2 py-1 rounded-lg border backdrop-blur-md ${
                              event.status === 'UPCOMING' ? 'bg-zec-gold text-black border-zec-gold' : 
                              event.status === 'RECURRING' ? 'bg-blue-500 text-white border-blue-500' :
                              'bg-gray-800 text-gray-400 border-gray-700'
                          }`}>
                              {event.status}
                          </span>
                      </div>
                  </div>
                  <div className="p-5">
                      <h3 className="text-xl font-black text-white mb-2">{event.title}</h3>
                      
                      <div className="flex items-center gap-4 text-xs text-gray-400 mb-4">
                          <div className="flex items-center gap-1.5">
                              <Calendar size={14} className="text-zec-gold" />
                              <span>{event.date}</span>
                          </div>
                          <div className="flex items-center gap-1.5">
                              <Trophy size={14} className="text-zec-gold" />
                              <span>{event.pool}</span>
                          </div>
                      </div>

                      {event.status !== 'COMPLETED' ? (
                        <button className="w-full py-3 bg-white/10 hover:bg-zec-gold hover:text-black text-white font-bold rounded-xl transition-colors text-sm">
                            Register Now
                        </button>
                      ) : (
                        <button disabled className="w-full py-3 bg-white/5 text-gray-600 font-bold rounded-xl text-sm cursor-not-allowed">
                            Event Ended
                        </button>
                      )}
                  </div>
              </div>
          ))}
      </div>
    </div>
  );
};
