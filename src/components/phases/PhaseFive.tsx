import React from 'react';
import { useGame } from '../../contexts/GameContext';
import { Eye, ArrowRight, CheckCircle, Settings } from 'lucide-react';

export default function PhaseFive() {
  const { state, dispatch } = useGame();
  const { currentProject } = state;

  const handleAdvancePhase = () => {
    dispatch({ type: 'ADVANCE_PHASE' });
    dispatch({ type: 'ADD_XP', payload: 30 });
  };

  const projectSummary = {
    template: currentProject?.template || '',
    difficulty: currentProject?.difficulty || '',
    layout: currentProject?.layout || '',
    tables: currentProject?.tables || [],
    features: currentProject?.features || []
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
          Fase 5: Preview & Teste
        </h2>
        <p className="text-slate-400">
          Revise seu SaaS antes do deploy final
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-6 mb-8">
        {/* Resumo do Projeto */}
        <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <Settings className="w-6 h-6 text-blue-400" />
            <h3 className="text-xl font-semibold text-slate-200">Configurações</h3>
          </div>
          
          <div className="space-y-4">
            <div>
              <label className="text-sm text-slate-400">Template</label>
              <p className="text-slate-200 font-medium">{projectSummary.template}</p>
            </div>
            
            <div>
              <label className="text-sm text-slate-400">Dificuldade</label>
              <p className="text-slate-200 font-medium">{projectSummary.difficulty}</p>
            </div>
            
            <div>
              <label className="text-sm text-slate-400">Layout</label>
              <p className="text-slate-200 font-medium">{projectSummary.layout || 'Não selecionado'}</p>
            </div>
            
            <div>
              <label className="text-sm text-slate-400">Tabelas ({projectSummary.tables.length})</label>
              <div className="flex flex-wrap gap-1 mt-1">
                {projectSummary.tables.map((table) => (
                  <span
                    key={table}
                    className="text-xs bg-blue-500/20 text-blue-400 px-2 py-1 rounded"
                  >
                    {table}
                  </span>
                ))}
              </div>
            </div>
            
            <div>
              <label className="text-sm text-slate-400">Features ({projectSummary.features.length})</label>
              <div className="flex flex-wrap gap-1 mt-1">
                {projectSummary.features.map((feature) => (
                  <span
                    key={feature}
                    className="text-xs bg-green-500/20 text-green-400 px-2 py-1 rounded"
                  >
                    {feature}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* Status de Preparação */}
        <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-6">
          <div className="flex items-center gap-3 mb-4">
            <CheckCircle className="w-6 h-6 text-green-400" />
            <h3 className="text-xl font-semibold text-slate-200">Status</h3>
          </div>
          
          <div className="space-y-3">
            <div className="flex items-center gap-3">
              <CheckCircle className="w-4 h-4 text-green-400" />
              <span className="text-slate-300">Template configurado</span>
            </div>
            <div className="flex items-center gap-3">
              <CheckCircle className="w-4 h-4 text-green-400" />
              <span className="text-slate-300">Layout definido</span>
            </div>
            <div className="flex items-center gap-3">
              <CheckCircle className="w-4 h-4 text-green-400" />
              <span className="text-slate-300">Banco estruturado</span>
            </div>
            <div className="flex items-center gap-3">
              <CheckCircle className="w-4 h-4 text-green-400" />
              <span className="text-slate-300">Features integradas</span>
            </div>
            <div className="flex items-center gap-3">
              <CheckCircle className="w-4 h-4 text-green-400" />
              <span className="text-slate-300">Pronto para deploy</span>
            </div>
          </div>
          
          <div className="mt-6 p-4 bg-green-500/10 border border-green-500/20 rounded-lg">
            <p className="text-green-400 text-sm">
              🎉 Seu SaaS está pronto! Clique em "Preview SaaS" na barra lateral para ver o resultado final.
            </p>
          </div>
        </div>
      </div>

      <div className="text-center">
        <button
          onClick={handleAdvancePhase}
          className="bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-8 py-3 rounded-lg transition-all duration-200 flex items-center gap-2 mx-auto font-medium"
        >
          Finalizar Projeto
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}