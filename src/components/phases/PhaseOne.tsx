import React from 'react';
import { useGame } from '../../contexts/GameContext';
import { ArrowRight, CheckCircle } from 'lucide-react';

export default function PhaseOne() {
  const { state, dispatch } = useGame();

  const handleAdvancePhase = () => {
    dispatch({ type: 'ADVANCE_PHASE' });
    dispatch({ type: 'ADD_XP', payload: 10 });
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
          Fase 1: Template & Dificuldade
        </h2>
        <p className="text-slate-400">
          Você escolheu o template <strong>{state.currentProject?.template}</strong> com dificuldade <strong>{state.currentProject?.difficulty}</strong>
        </p>
      </div>

      <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-8 mb-8">
        <div className="flex items-center gap-4 mb-6">
          <CheckCircle className="w-8 h-8 text-green-400" />
          <div>
            <h3 className="text-xl font-semibold text-slate-200">Template Selecionado!</h3>
            <p className="text-slate-400">Seu projeto foi inicializado com sucesso</p>
          </div>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          <div className="bg-slate-900/50 rounded-lg p-4">
            <h4 className="font-medium text-slate-200 mb-2">Detalhes do Projeto</h4>
            <div className="space-y-2 text-sm">
              <div className="flex justify-between">
                <span className="text-slate-400">Template:</span>
                <span className="text-slate-300">{state.currentProject?.template}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Dificuldade:</span>
                <span className="text-slate-300">{state.currentProject?.difficulty}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-slate-400">Fase Atual:</span>
                <span className="text-slate-300">{state.currentProject?.phase} de 6</span>
              </div>
            </div>
          </div>

          <div className="bg-slate-900/50 rounded-lg p-4">
            <h4 className="font-medium text-slate-200 mb-2">Próximos Passos</h4>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>✓ Template selecionado</li>
              <li>→ Escolher layout e UI</li>
              <li>→ Definir tabelas do banco</li>
              <li>→ Adicionar funcionalidades</li>
              <li>→ Preview e testes</li>
              <li>→ Deploy final</li>
            </ul>
          </div>
        </div>
      </div>

      <div className="text-center">
        <button
          onClick={handleAdvancePhase}
          className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-3 rounded-lg transition-all duration-200 flex items-center gap-2 mx-auto font-medium"
        >
          Continuar para Layout
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}