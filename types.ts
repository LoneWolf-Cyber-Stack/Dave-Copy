
export interface User {
  id: string; // UUID or internal ID
  playerId: string; // The visible 4 digit + 2 char ID
  username?: string;
  avatarId: string; // ID of the selected character
  isVerified: boolean;
  balance: number;
  createdAt: number;
}

export enum GameType {
  PICTURE_RUSH = 'PICTURE_RUSH',
  PICTURE_MATCH = 'PICTURE_MATCH',
}

export interface GameRoom {
  id: string;
  type: GameType;
  hostName: string; // Display name of host
  hostAvatar: string; // Avatar of host
  stake: number;
  maxPlayers: number;
  currentPlayers: number;
  status: 'WAITING' | 'STARTING' | 'PLAYING' | 'FINISHED';
  createdAt: number;
}

export interface Transaction {
  id: string;
  type: 'DEPOSIT' | 'WITHDRAWAL' | 'GAME_STAKE' | 'GAME_WIN' | 'VERIFICATION_FEE';
  amount: number;
  date: number;
  status: 'PENDING' | 'COMPLETED' | 'FAILED';
  memo?: string;
}

export interface ChatMessage {
  id: string;
  sender: string;
  text: string;
  isCorrect: boolean;
  timestamp: number;
}

export type Screen = 'AUTH' | 'HOME' | 'GAMES' | 'WALLET' | 'PROFILE' | 'GAME_LOBBY' | 'PLAY_MATCH' | 'PLAY_RUSH';
