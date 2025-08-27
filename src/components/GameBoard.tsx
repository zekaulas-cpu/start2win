import React from 'react';
import { useGame } from '../contexts/GameContext';
import PhaseOne from './phases/PhaseOne';
import PhaseTwo from './phases/PhaseTwo';
import PhaseThree from './phases/PhaseThree';
import PhaseFour from './phases/PhaseFour';
import PhaseFive from './phases/PhaseFive';
import PhaseSix from './phases/PhaseSix';
import { Trophy, Target, Zap } from 'lucide-react';

export default function GameBoard() {
  const { state } = useGame();
  const { currentProject } = state;

  if (!currentProject) {
    return (
      <div className="h-full flex items-center justify-center">
        <div className="text-center max-w-md">
          <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-purple-600 rounded-full flex items-center justify-center mx-auto mb-6 animate-pulse-slow">
            <Target className="w-10 h-10 text-white" />
          </div>
          <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Pronto para começar?
          </h2>
          <p className="text-slate-400 mb-6">
            Escolha um template na barra lateral para começar a construir seu SaaS!
          </p>
          <div className="flex items-center justify-center gap-4 text-sm text-slate-500">
            <div className="flex items-center gap-2">
              <Trophy className="w-4 h-4" />
              <span>Ganhe XP</span>
            </div>
            <div className="flex items-center gap-2">
              <Zap className="w-4 h-4" />
              <span>Desbloqueie recursos</span>
            </div>
          </div>
        </div>
      </div>
    );
  }

  const renderPhase = () => {
    switch (currentProject.phase) {
      case 1:
        return <PhaseOne />;
      case 2:
        return <PhaseTwo />;
      case 3:
        return <PhaseThree />;
      case 4:
        return <PhaseFour />;
      case 5:
        return <PhaseFive />;
      case 6:
        return <PhaseSix />;
      default:
        return <PhaseOne />;
    }
  };

  return (
    <div className="h-full overflow-auto">
      {/* Progress Bar */}
      <div className="sticky top-0 z-10 bg-slate-800/90 backdrop-blur-sm border-b border-slate-700/50 p-4">
        <div className="container mx-auto">
          <div className="flex items-center justify-between mb-2">
            <h2 className="text-lg font-semibold">
              Fase {currentProject.phase} de 6
            </h2>
            <span className="text-sm text-slate-400">
              {currentProject.template} • {currentProject.difficulty}
            </span>
          </div>
          <div className="w-full bg-slate-700 rounded-full h-2">
            <div 
              className="bg-gradient-to-r from-blue-500 to-purple-500 h-2 rounded-full transition-all duration-500"
              style={{ width: `${(currentProject.phase / 6) * 100}%` }}
            />
          </div>
        </div>
      </div>

      {/* Phase Content */}
      <div className="container mx-auto p-6">
        {renderPhase()}
      </div>
    </div>
  );
}