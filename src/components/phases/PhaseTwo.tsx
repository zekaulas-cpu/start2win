import React from 'react';
import { useGame } from '../../contexts/GameContext';
import { Palette, ArrowRight } from 'lucide-react';

const layouts = [
  {
    id: 'minimalista',
    name: 'Minimalista',
    description: 'Design limpo e focado no essencial',
    colors: ['#ffffff', '#f8fafc', '#64748b'],
    preview: 'Clean, espaços em branco, tipografia simples'
  },
  {
    id: 'moderno',
    name: 'Moderno',
    description: 'Visual contemporâneo com gradientes',
    colors: ['#3b82f6', '#8b5cf6', '#1e293b'],
    preview: 'Gradientes, sombras, elementos flutuantes'
  },
  {
    id: 'bold',
    name: 'Bold',
    description: 'Cores vibrantes e elementos marcantes',
    colors: ['#ef4444', '#f59e0b', '#10b981'],
    preview: 'Cores fortes, contrastes altos, visual impactante'
  }
];

export default function PhaseTwo() {
  const { state, dispatch } = useGame();
  const [selectedLayout, setSelectedLayout] = React.useState(state.currentProject?.layout || '');

  const handleSelectLayout = (layoutId: string) => {
    setSelectedLayout(layoutId);
    dispatch({ type: 'SET_LAYOUT', payload: layoutId });
  };

  const handleAdvancePhase = () => {
    if (selectedLayout) {
      dispatch({ type: 'ADVANCE_PHASE' });
      dispatch({ type: 'ADD_XP', payload: 15 });
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
          Fase 2: Layout & UI
        </h2>
        <p className="text-slate-400">
          Escolha o estilo visual que melhor representa seu SaaS
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6 mb-8">
        {layouts.map((layout) => (
          <button
            key={layout.id}
            onClick={() => handleSelectLayout(layout.id)}
            className={`p-6 rounded-xl border-2 transition-all duration-300 text-left card-hover ${
              selectedLayout === layout.id
                ? 'border-blue-500 bg-blue-500/10'
                : 'border-slate-700 bg-slate-800/50 hover:border-slate-600'
            }`}
          >
            <div className="flex items-center gap-3 mb-4">
              <Palette className="w-6 h-6 text-blue-400" />
              <h3 className="text-lg font-semibold text-slate-200">{layout.name}</h3>
            </div>
            
            <p className="text-slate-400 text-sm mb-4">{layout.description}</p>
            
            {/* Color Preview */}
            <div className="flex gap-2 mb-4">
              {layout.colors.map((color, index) => (
                <div
                  key={index}
                  className="w-8 h-8 rounded-full border-2 border-slate-600"
                  style={{ backgroundColor: color }}
                />
              ))}
            </div>
            
            <div className="bg-slate-900/50 rounded-lg p-3">
              <p className="text-xs text-slate-500">{layout.preview}</p>
            </div>
            
            {selectedLayout === layout.id && (
              <div className="mt-4 flex items-center gap-2 text-blue-400 text-sm">
                <div className="w-2 h-2 bg-blue-400 rounded-full" />
                Selecionado
              </div>
            )}
          </button>
        ))}
      </div>

      <div className="text-center">
        <button
          onClick={handleAdvancePhase}
          disabled={!selectedLayout}
          className={`px-8 py-3 rounded-lg transition-all duration-200 flex items-center gap-2 mx-auto font-medium ${
            selectedLayout
              ? 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white'
              : 'bg-slate-700 text-slate-500 cursor-not-allowed'
          }`}
        >
          Continuar para Tabelas
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}