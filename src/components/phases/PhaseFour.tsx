import React from 'react';
import { useGame } from '../../contexts/GameContext';
import { Zap, ArrowRight, Check, Lock } from 'lucide-react';

const features = [
  {
    id: 'login',
    name: 'Sistema de Login',
    description: 'Autenticação e registro de usuários',
    unlocked: true,
    xpRequired: 0
  },
  {
    id: 'crud',
    name: 'CRUD Básico',
    description: 'Criar, ler, atualizar e deletar registros',
    unlocked: true,
    xpRequired: 0
  },
  {
    id: 'checkout',
    name: 'Sistema de Checkout',
    description: 'Processamento de pagamentos',
    unlocked: true,
    xpRequired: 50
  },
  {
    id: 'chat',
    name: 'Chat em Tempo Real',
    description: 'Comunicação entre usuários',
    unlocked: true,
    xpRequired: 100
  },
  {
    id: 'analytics',
    name: 'Dashboard Analytics',
    description: 'Relatórios e métricas',
    unlocked: true,
    xpRequired: 150
  },
  {
    id: 'estoque',
    name: 'Controle de Estoque',
    description: 'Gerenciamento de inventário',
    unlocked: true,
    xpRequired: 120
  },
  {
    id: 'comissoes',
    name: 'Sistema de Comissões',
    description: 'Cálculo automático de comissões',
    unlocked: true,
    xpRequired: 200
  },
  {
    id: 'notificacoes',
    name: 'Notificações Push',
    description: 'Alertas em tempo real',
    unlocked: true,
    xpRequired: 180
  }
];

export default function PhaseFour() {
  const { state, dispatch } = useGame();
  const selectedFeatures = state.currentProject?.features || [];
  const userXp = state.user.xp;

  const handleToggleFeature = (featureId: string) => {
    const feature = features.find(f => f.id === featureId);
    if (!feature || (!feature.unlocked && userXp < feature.xpRequired)) return;

    if (selectedFeatures.includes(featureId)) {
      // Remove feature (não implementado para simplificar)
      return;
    } else {
      dispatch({ type: 'ADD_FEATURE', payload: featureId });
    }
  };

  const handleAdvancePhase = () => {
    if (selectedFeatures.length > 0) {
      dispatch({ type: 'ADVANCE_PHASE' });
      dispatch({ type: 'ADD_XP', payload: 25 });
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
          Fase 4: Funcionalidades
        </h2>
        <p className="text-slate-400">
          Adicione recursos avançados ao seu SaaS (múltipla seleção)
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-4 mb-8">
        {features.map((feature) => {
          const isSelected = selectedFeatures.includes(feature.id);
          const canSelect = feature.unlocked || userXp >= feature.xpRequired;
          
          return (
            <button
              key={feature.id}
              onClick={() => handleToggleFeature(feature.id)}
              disabled={!canSelect}
              className={`p-4 rounded-xl border-2 transition-all duration-300 text-left ${
                !canSelect
                  ? 'border-slate-700 bg-slate-800/30 opacity-50 cursor-not-allowed'
                  : isSelected
                  ? 'border-green-500 bg-green-500/10 card-hover'
                  : 'border-slate-700 bg-slate-800/50 hover:border-slate-600 card-hover'
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  {canSelect ? (
                    <Zap className="w-5 h-5 text-blue-400" />
                  ) : (
                    <Lock className="w-5 h-5 text-slate-500" />
                  )}
                  <div>
                    <h3 className="font-semibold text-slate-200">{feature.name}</h3>
                    {!canSelect && (
                      <span className="text-xs bg-red-500/20 text-red-400 px-2 py-0.5 rounded-full">
                        Requer {feature.xpRequired} XP
                      </span>
                    )}
                  </div>
                </div>
                {isSelected && (
                  <Check className="w-5 h-5 text-green-400" />
                )}
              </div>
              
              <p className="text-slate-400 text-sm">{feature.description}</p>
            </button>
          );
        })}
      </div>

      {selectedFeatures.length > 0 && (
        <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-6 mb-8">
          <h3 className="font-semibold text-slate-200 mb-4">Funcionalidades Selecionadas:</h3>
          <div className="flex flex-wrap gap-2">
            {selectedFeatures.map((featureId) => {
              const feature = features.find(f => f.id === featureId);
              return (
                <span
                  key={featureId}
                  className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-sm"
                >
                  {feature?.name}
                </span>
              );
            })}
          </div>
        </div>
      )}

      <div className="text-center">
        <button
          onClick={handleAdvancePhase}
          disabled={selectedFeatures.length === 0}
          className={`px-8 py-3 rounded-lg transition-all duration-200 flex items-center gap-2 mx-auto font-medium ${
            selectedFeatures.length > 0
              ? 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white'
              : 'bg-slate-700 text-slate-500 cursor-not-allowed'
          }`}
        >
          Continuar para Preview
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}