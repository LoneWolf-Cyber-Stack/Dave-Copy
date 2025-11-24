
import { createContext, useContext, useState, useEffect, ReactNode } from 'react';
import { User, Transaction, GameRoom, GameType } from '../types';

interface StoreContextType {
  user: User | null;
  transactions: Transaction[];
  isAuthenticated: boolean;
  activeGame: GameRoom | null;
  rooms: GameRoom[];
  hideBalance: boolean;
  login: (idOrUsername: string, password: string) => Promise<boolean>;
  signup: (password: string) => Promise<User>;
  logout: () => void;
  verifyAccount: (txId: string) => Promise<boolean>;
  updateUsername: (newUsername: string) => Promise<boolean>;
  updateAvatar: (avatarId: string) => Promise<boolean>;
  deposit: (amount: number) => Promise<void>;
  withdraw: (amount: number) => Promise<boolean>;
  toggleHideBalance: () => void;
  createGame: (type: GameType, stake: number, maxPlayers: number, directPayment?: boolean) => void;
  joinGame: (roomId: string) => void;
  endGame: (won: boolean, reward: number) => void;
  resetGame: () => void;
}

const StoreContext = createContext<StoreContextType | undefined>(undefined);

const MOCK_USER_STORAGE_KEY = 'zecarena_user';
const MOCK_TX_STORAGE_KEY = 'zecarena_txs';
const ROOMS_STORAGE_KEY = 'zecarena_rooms';
const USERNAMES_STORAGE_KEY = 'zecarena_usernames'; 
const HIDE_BALANCE_KEY = 'zecarena_hide_balance';

export const HEROES = [
  { id: 'hero_1', name: 'Blaze', url: 'https://api.dicebear.com/9.x/adventurer/svg?seed=Blaze&backgroundColor=b6e3f4' },
  { id: 'hero_2', name: 'Raven', url: 'https://api.dicebear.com/9.x/adventurer/svg?seed=Raven&backgroundColor=ffdfbf' },
  { id: 'hero_3', name: 'Titan', url: 'https://api.dicebear.com/9.x/adventurer/svg?seed=Titan&backgroundColor=c0aede' },
  { id: 'hero_4', name: 'Luna', url: 'https://api.dicebear.com/9.x/adventurer/svg?seed=Luna&backgroundColor=d1d4f9' },
  { id: 'hero_5', name: 'Frost', url: 'https://api.dicebear.com/9.x/adventurer/svg?seed=Frost&backgroundColor=b6e3f4' },
  { id: 'hero_6', name: 'Ember', url: 'https://api.dicebear.com/9.x/adventurer/svg?seed=Ember&backgroundColor=ffd5dc' },
  { id: 'hero_7', name: 'Storm', url: 'https://api.dicebear.com/9.x/adventurer/svg?seed=Storm&backgroundColor=c0aede' },
  { id: 'hero_8', name: 'Jade', url: 'https://api.dicebear.com/9.x/adventurer/svg?seed=Jade&backgroundColor=d1d4f9' },
  { id: 'hero_9', name: 'Viper', url: 'https://api.dicebear.com/9.x/adventurer/svg?seed=Viper&backgroundColor=ffdfbf' },
  { id: 'hero_10', name: 'Nova', url: 'https://api.dicebear.com/9.x/adventurer/svg?seed=Nova&backgroundColor=c0aede' },
  { id: 'hero_11', name: 'Shadow', url: 'https://api.dicebear.com/9.x/adventurer/svg?seed=Shadow&backgroundColor=d1d4f9' },
  { id: 'hero_12', name: 'Flash', url: 'https://api.dicebear.com/9.x/adventurer/svg?seed=Flash&backgroundColor=b6e3f4' },
  { id: 'hero_13', name: 'Rogue', url: 'https://api.dicebear.com/9.x/adventurer/svg?seed=Rogue&backgroundColor=ffd5dc' },
  { id: 'hero_14', name: 'Ace', url: 'https://api.dicebear.com/9.x/adventurer/svg?seed=Ace&backgroundColor=c0aede' },
  { id: 'hero_15', name: 'Zephyr', url: 'https://api.dicebear.com/9.x/adventurer/svg?seed=Zephyr&backgroundColor=d1d4f9' },
  { id: 'hero_16', name: 'Spark', url: 'https://api.dicebear.com/9.x/adventurer/svg?seed=Spark&backgroundColor=b6e3f4' },
  { id: 'hero_17', name: 'Ghost', url: 'https://api.dicebear.com/9.x/adventurer/svg?seed=Ghost&backgroundColor=ffdfbf' },
  { id: 'hero_18', name: 'Iron', url: 'https://api.dicebear.com/9.x/adventurer/svg?seed=Iron&backgroundColor=c0aede' },
  { id: 'hero_19', name: 'Neon', url: 'https://api.dicebear.com/9.x/adventurer/svg?seed=Neon&backgroundColor=d1d4f9' },
  { id: 'hero_20', name: 'Cyber', url: 'https://api.dicebear.com/9.x/adventurer/svg?seed=Cyber&backgroundColor=b6e3f4' },
];

export const getHeroImage = (avatarId: string) => {
    return HEROES.find(h => h.id === avatarId)?.url || HEROES[0].url;
};

const generatePlayerId = () => {
  const digits = Math.floor(1000 + Math.random() * 9000);
  const letters = "ABCDEFGHIJKLMNOPQRSTUVWXYZ";
  const char1 = letters.charAt(Math.floor(Math.random() * letters.length));
  const char2 = letters.charAt(Math.floor(Math.random() * letters.length));
  return `${digits}${char1}${char2}`;
};

export const StoreProvider = ({ children }: { children?: ReactNode }) => {
  const [user, setUser] = useState<User | null>(null);
  const [transactions, setTransactions] = useState<Transaction[]>([]);
  const [activeGame, setActiveGame] = useState<GameRoom | null>(null);
  const [rooms, setRooms] = useState<GameRoom[]>([]);
  
  const [hideBalance, setHideBalance] = useState(() => {
    return localStorage.getItem(HIDE_BALANCE_KEY) === 'true';
  });

  // Load initial data
  useEffect(() => {
    const storedUser = localStorage.getItem(MOCK_USER_STORAGE_KEY);
    const storedTxs = localStorage.getItem(MOCK_TX_STORAGE_KEY);
    const storedRooms = localStorage.getItem(ROOMS_STORAGE_KEY);
    
    if (storedUser) setUser(JSON.parse(storedUser));
    if (storedTxs) setTransactions(JSON.parse(storedTxs));
    if (storedRooms) setRooms(JSON.parse(storedRooms));

    // Listen for storage changes (for multi-tab room syncing)
    const handleStorageChange = (e: StorageEvent) => {
        if (e.key === ROOMS_STORAGE_KEY && e.newValue) {
            setRooms(JSON.parse(e.newValue));
        }
    };
    window.addEventListener('storage', handleStorageChange);
    return () => window.removeEventListener('storage', handleStorageChange);
  }, []);

  // Persist Data
  useEffect(() => {
    if (user) localStorage.setItem(MOCK_USER_STORAGE_KEY, JSON.stringify(user));
    else localStorage.removeItem(MOCK_USER_STORAGE_KEY);
  }, [user]);

  useEffect(() => {
    localStorage.setItem(MOCK_TX_STORAGE_KEY, JSON.stringify(transactions));
  }, [transactions]);

  // Sync rooms to storage whenever it changes
  useEffect(() => {
      localStorage.setItem(ROOMS_STORAGE_KEY, JSON.stringify(rooms));
      
      // If active game exists, ensure it is synced with the latest room state
      if (activeGame) {
          const updatedRoom = rooms.find(r => r.id === activeGame.id);
          if (updatedRoom && (updatedRoom.currentPlayers !== activeGame.currentPlayers || updatedRoom.status !== activeGame.status)) {
              setActiveGame(updatedRoom);
          }
      }
  }, [rooms]);

  const toggleHideBalance = () => {
    setHideBalance(prev => {
      const newState = !prev;
      localStorage.setItem(HIDE_BALANCE_KEY, String(newState));
      return newState;
    });
  };

  const signup = async (password: string): Promise<User> => {
    await new Promise(r => setTimeout(r, 1000));
    let newId = generatePlayerId();
    while (localStorage.getItem(`pwd_${newId}`)) {
        newId = generatePlayerId();
    }
    const newUser: User = {
      id: crypto.randomUUID(),
      playerId: newId,
      isVerified: false,
      balance: 0,
      avatarId: 'hero_1',
      createdAt: Date.now(),
    };
    localStorage.setItem(`pwd_${newUser.playerId}`, password);
    setUser(newUser);
    return newUser;
  };

  const login = async (idOrUsername: string, password: string): Promise<boolean> => {
    await new Promise(r => setTimeout(r, 1000));
    let targetPlayerId = idOrUsername;
    const takenMap = JSON.parse(localStorage.getItem(USERNAMES_STORAGE_KEY) || '{}');
    const lowerInput = idOrUsername.toLowerCase();
    if (takenMap[lowerInput]) {
        targetPlayerId = takenMap[lowerInput];
    }
    const storedUserStr = localStorage.getItem(MOCK_USER_STORAGE_KEY);
    if (storedUserStr) {
      const u = JSON.parse(storedUserStr);
      if (u.playerId === targetPlayerId) {
          const storedPwd = localStorage.getItem(`pwd_${u.playerId}`);
          if (storedPwd === password) {
              setUser(u);
              return true;
          }
      }
    }
    const storedPwd = localStorage.getItem(`pwd_${targetPlayerId}`);
    if (storedPwd === password) {
        const foundUsername = Object.keys(takenMap).find(key => takenMap[key] === targetPlayerId);
        setUser({
            id: crypto.randomUUID(),
            playerId: targetPlayerId,
            isVerified: !!foundUsername, 
            username: idOrUsername === targetPlayerId ? undefined : idOrUsername,
            avatarId: 'hero_1',
            balance: 0,
            createdAt: Date.now()
        });
        return true;
    }
    return false;
  };

  const logout = () => {
    setUser(null);
    setActiveGame(null);
  };

  const verifyAccount = async (txId: string): Promise<boolean> => {
    if (!user) return false;
    await new Promise(r => setTimeout(r, 2000));
    let randomNum = Math.floor(Math.random()*1000);
    let defaultName = `ZecWarrior${randomNum}`;
    const takenMap = JSON.parse(localStorage.getItem(USERNAMES_STORAGE_KEY) || '{}');
    while(takenMap[defaultName.toLowerCase()]) {
        randomNum = Math.floor(Math.random()*10000);
        defaultName = `ZecWarrior${randomNum}`;
    }
    takenMap[defaultName.toLowerCase()] = user.playerId;
    localStorage.setItem(USERNAMES_STORAGE_KEY, JSON.stringify(takenMap));
    const updatedUser = { ...user, isVerified: true, username: defaultName };
    setUser(updatedUser);
    addTransaction({
        id: crypto.randomUUID(),
        type: 'VERIFICATION_FEE',
        amount: 0, 
        date: Date.now(),
        status: 'COMPLETED',
        memo: `Verified via Tx: ${txId.substring(0,8)}...`
    });
    return true;
  };

  const updateUsername = async (newUsername: string): Promise<boolean> => {
    if (!user) return false;
    const lowerName = newUsername.toLowerCase();
    const takenMap = JSON.parse(localStorage.getItem(USERNAMES_STORAGE_KEY) || '{}');
    if (takenMap[lowerName] && takenMap[lowerName] !== user.playerId) return false;
    if (user.username) delete takenMap[user.username.toLowerCase()];
    takenMap[lowerName] = user.playerId;
    localStorage.setItem(USERNAMES_STORAGE_KEY, JSON.stringify(takenMap));
    setUser({ ...user, username: newUsername });
    return true;
  };

  const updateAvatar = async (avatarId: string): Promise<boolean> => {
    if (!user || !user.isVerified) return false;
    setUser({ ...user, avatarId });
    return true;
  };

  const addTransaction = (tx: Transaction) => {
    setTransactions(prev => [tx, ...prev]);
  };

  const deposit = async (amount: number) => {
    await new Promise(r => setTimeout(r, 2000));
    if (!user) return;
    setUser({ ...user, balance: user.balance + amount });
    addTransaction({
      id: crypto.randomUUID(),
      type: 'DEPOSIT',
      amount: amount,
      date: Date.now(),
      status: 'COMPLETED'
    });
  };

  const withdraw = async (amount: number): Promise<boolean> => {
    if (!user || user.balance < amount || !user.isVerified) return false;
    await new Promise(r => setTimeout(r, 2000));
    setUser({ ...user, balance: user.balance - amount });
    addTransaction({
      id: crypto.randomUUID(),
      type: 'WITHDRAWAL',
      amount: -amount,
      date: Date.now(),
      status: 'COMPLETED'
    });
    return true;
  };

  const createGame = (type: GameType, stake: number, maxPlayers: number, directPayment: boolean = false) => {
    if (stake > 0) {
        if (!directPayment) {
            if (!user || user.balance < stake) {
                alert("Insufficient balance!");
                return;
            }
            setUser({ ...user, balance: user.balance - stake });
            addTransaction({
                id: crypto.randomUUID(),
                type: 'GAME_STAKE',
                amount: -stake,
                date: Date.now(),
                status: 'COMPLETED',
                memo: `Stake for ${type}`
            });
        } else {
             addTransaction({
                id: crypto.randomUUID(),
                type: 'GAME_STAKE',
                amount: 0,
                date: Date.now(),
                status: 'COMPLETED',
                memo: `Direct Stake for ${type}`
            });
        }
    }

    const newRoom: GameRoom = {
        id: Math.floor(1000 + Math.random() * 9000).toString(),
        type,
        hostName: user?.username || `Agent ${user?.playerId}`,
        hostAvatar: user?.avatarId || 'hero_1',
        stake,
        maxPlayers,
        currentPlayers: 1,
        status: 'WAITING',
        createdAt: Date.now()
    };

    setRooms(prev => [newRoom, ...prev]);
    setActiveGame(newRoom);
  };

  const joinGame = (roomId: string) => {
      const roomIndex = rooms.findIndex(r => r.id === roomId);
      if (roomIndex === -1) return;

      const room = rooms[roomIndex];
      // Deduct stake if mock user (in real app, confirm payment)
      if (user && room.stake > 0) {
           setUser({ ...user, balance: user.balance - room.stake });
      }

      const updatedRoom = { 
          ...room, 
          currentPlayers: room.currentPlayers + 1,
          status: (room.currentPlayers + 1) >= room.maxPlayers ? 'STARTING' as const : 'WAITING' as const
      };

      const newRooms = [...rooms];
      newRooms[roomIndex] = updatedRoom;
      setRooms(newRooms);
      setActiveGame(updatedRoom);
  };

  const endGame = (won: boolean, reward: number) => {
    if (!user || !activeGame) return;

    if (won && reward > 0) {
        setUser(prev => {
            if (!prev) return null;
            return { ...prev, balance: prev.balance + reward };
        });
        addTransaction({
          id: crypto.randomUUID(),
          type: 'GAME_WIN',
          amount: reward,
          date: Date.now(),
          status: 'COMPLETED',
          memo: `Win in ${activeGame.type}`
        });
    }
    
    // Remove game from rooms list
    setRooms(prev => prev.filter(r => r.id !== activeGame.id));
    setActiveGame(null);
  };

  const resetGame = () => setActiveGame(null);

  return (
    <StoreContext.Provider value={{
      user,
      transactions,
      isAuthenticated: !!user,
      activeGame,
      rooms,
      hideBalance,
      login,
      signup,
      logout,
      verifyAccount,
      updateUsername,
      updateAvatar,
      deposit,
      withdraw,
      toggleHideBalance,
      createGame,
      joinGame,
      endGame,
      resetGame
    }}>
      {children}
    </StoreContext.Provider>
  );
};

export const useStore = () => {
  const context = useContext(StoreContext);
  if (!context) throw new Error("useStore must be used within StoreProvider");
  return context;
};
