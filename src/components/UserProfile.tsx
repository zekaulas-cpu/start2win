import React from 'react';
import { useGame } from '../contexts/GameContext';
import { User, Star, Coins, Trophy } from 'lucide-react';

export default function UserProfile() {
  const { state } = useGame();
  const { user } = state;

  const xpToNextLevel = (user.level * 100) - user.xp;

  return (
    <div className="flex items-center gap-4">
      {/* XP Progress */}
      <div className="hidden sm:flex items-center gap-2">
        <Star className="w-4 h-4 text-yellow-400" />
        <div className="text-sm">
          <span className="text-slate-300">{user.xp} XP</span>
          <span className="text-slate-500 ml-1">
            ({xpToNextLevel} para próximo nível)
          </span>
        </div>
      </div>

      {/* Coins */}
      <div className="flex items-center gap-2">
        <Coins className="w-4 h-4 text-yellow-400" />
        <span className="text-sm text-slate-300">{user.coins}</span>
      </div>

      {/* Level */}
      <div className="flex items-center gap-2">
        <Trophy className="w-4 h-4 text-blue-400" />
        <span className="text-sm text-slate-300">Nível {user.level}</span>
      </div>

      {/* Avatar */}
      <div className="w-8 h-8 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center">
        <User className="w-4 h-4 text-white" />
      </div>
    </div>
  );
}