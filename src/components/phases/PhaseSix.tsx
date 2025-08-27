import React, { useEffect } from 'react';
import { useGame } from '../../contexts/GameContext';
import { Rocket, Trophy, Star, Coins } from 'lucide-react';
import confetti from 'canvas-confetti';

export default function PhaseSix() {
  const { state, dispatch } = useGame();
  const [showSuccess, setShowSuccess] = React.useState(false);

  useEffect(() => {
    setShowSuccess(true);
    // Animação de confete
    const duration = 3000;
    const end = Date.now() + duration;

    const frame = () => {
      confetti({
        particleCount: 2,
        angle: 60,
        spread: 55,
        origin: { x: 0 },
        colors: ['#3b82f6', '#8b5cf6', '#10b981']
      });
      confetti({
        particleCount: 2,
        angle: 120,
        spread: 55,
        origin: { x: 1 },
        colors: ['#3b82f6', '#8b5cf6', '#10b981']
      });

      if (Date.now() < end) {
        requestAnimationFrame(frame);
      }
    };
    frame();
  }, []);

  const handleCompleteProject = () => {
    dispatch({ type: 'COMPLETE_PROJECT' });
    // Adicionar XP e moedas de bônus
    dispatch({ type: 'ADD_XP', payload: xpGained });
    dispatch({ type: 'ADD_COINS', payload: 50 });
  };

  const xpGained = state.currentProject?.difficulty === 'iniciante' ? 50 : 
                  state.currentProject?.difficulty === 'medio' ? 100 : 200;

  return (
    <div className="max-w-4xl mx-auto text-center">
      {showSuccess && (
        <div className="mb-8 p-6 bg-gradient-to-r from-green-500/20 to-emerald-500/20 border border-green-500/30 rounded-xl">
          <h2 className="text-2xl font-bold text-green-400 mb-2">🎉 SaaS Criado e Publicado com Sucesso!</h2>
          <p className="text-green-300">Seu SaaS está online e funcionando perfeitamente!</p>
        </div>
      )}
      
      <div className="mb-8">
        <div className="w-20 h-20 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center mx-auto mb-6 animate-bounce-slow">
          <Trophy className="w-10 h-10 text-white" />
        </div>
        
        <h2 className="text-4xl font-bold mb-4 bg-gradient-to-r from-yellow-400 to-orange-400 bg-clip-text text-transparent">
          🎉 Parabéns!
        </h2>
        
        <p className="text-xl text-slate-300 mb-2">
          Seu SaaS foi criado com sucesso!
        </p>
        
        <p className="text-slate-400">
          Você completou todas as fases e construiu um SaaS completo
        </p>
      </div>

      <div className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 border border-slate-700/50 rounded-xl p-8 mb-8">
        <h3 className="text-2xl font-semibold text-slate-200 mb-6">Projeto Finalizado</h3>
        
        <div className="grid md:grid-cols-3 gap-6 mb-8">
          <div className="text-center">
            <div className="w-12 h-12 bg-blue-500/20 rounded-lg flex items-center justify-center mx-auto mb-3">
              <Rocket className="w-6 h-6 text-blue-400" />
            </div>
            <h4 className="font-medium text-slate-200 mb-1">Deploy Realizado</h4>
            <p className="text-sm text-slate-400">Seu SaaS está online</p>
          </div>
          
          <div className="text-center">
            <div className="w-12 h-12 bg-yellow-500/20 rounded-lg flex items-center justify-center mx-auto mb-3">
              <Star className="w-6 h-6 text-yellow-400" />
            </div>
            <h4 className="font-medium text-slate-200 mb-1">+{xpGained} XP</h4>
            <p className="text-sm text-slate-400">Experiência ganha</p>
          </div>
          
          <div className="text-center">
            <div className="w-12 h-12 bg-green-500/20 rounded-lg flex items-center justify-center mx-auto mb-3">
              <Coins className="w-6 h-6 text-green-400" />
            </div>
            <h4 className="font-medium text-slate-200 mb-1">+50 Moedas</h4>
            <p className="text-sm text-slate-400">Recompensa obtida</p>
          </div>
        </div>

        <div className="bg-slate-900/50 rounded-lg p-6 mb-6">
          <h4 className="font-medium text-slate-200 mb-4">Resumo do Projeto</h4>
          <div className="grid md:grid-cols-2 gap-4 text-sm">
            <div>
              <span className="text-slate-400">Template:</span>
              <span className="text-slate-300 ml-2">{state.currentProject?.template}</span>
            </div>
            <div>
              <span className="text-slate-400">Dificuldade:</span>
              <span className="text-slate-300 ml-2">{state.currentProject?.difficulty}</span>
            </div>
            <div>
              <span className="text-slate-400">Layout:</span>
              <span className="text-slate-300 ml-2">{state.currentProject?.layout}</span>
            </div>
            <div>
              <span className="text-slate-400">Funcionalidades:</span>
              <span className="text-slate-300 ml-2">{state.currentProject?.features.length}</span>
            </div>
          </div>
        </div>

        <div className="bg-gradient-to-r from-green-500/10 to-emerald-500/10 border border-green-500/20 rounded-lg p-4 mb-6">
          <p className="text-green-400 text-sm">
            🚀 Deploy realizado com sucesso! Seu SaaS está online em: https://meu-saas-{state.currentProject?.id}.vercel.app
          </p>
        </div>
        
        <div className="bg-gradient-to-r from-yellow-500/10 to-orange-500/10 border border-yellow-500/20 rounded-lg p-4 mb-6">
          <p className="text-yellow-400 text-sm">
            💰 Primeira venda simulada: R$ 97,00 - Parabéns pelo seu primeiro cliente! 🎊
          </p>
        </div>
      </div>

      <div className="space-y-4">
        <button
          onClick={handleCompleteProject}
          className="bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-8 py-3 rounded-lg transition-all duration-200 flex items-center gap-2 mx-auto font-medium text-lg"
        >
          <Trophy className="w-5 h-5" />
          Salvar Projeto & Voltar ao Início
        </button>
        
        <p className="text-slate-500 text-sm">
          Projeto salvo! Você ganhou {xpGained} XP e 50 moedas. Crie novos SaaS com recursos desbloqueados!
        </p>
      </div>
    </div>
  );
}