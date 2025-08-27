import React, { useState } from 'react';
import { useGame } from '../contexts/GameContext';
import { Play, Trash2, Edit3, Sparkles, Rocket, Code } from 'lucide-react';
import TemplateSelector from './TemplateSelector';

interface PromptSidebarProps {
  onPreview: () => void;
}

export default function PromptSidebar({ onPreview }: PromptSidebarProps) {
  const { state, dispatch } = useGame();
  const [showTemplates, setShowTemplates] = useState(!state.currentProject);

  const handleCreateProject = (template: string, difficulty: string) => {
    dispatch({ type: 'CREATE_PROJECT', payload: { template, difficulty } });
    setShowTemplates(false);
  };

  const handleNewProject = () => {
    setShowTemplates(true);
  };

  const canPreview = state.currentProject && state.currentProject.phase >= 2 && state.currentProject.layout;

  return (
    <div className="w-80 border-r border-slate-700/50 glass-effect flex flex-col">
      {/* Header */}
      <div className="p-4 border-b border-slate-700/50">
        <div className="flex items-center gap-2 mb-3">
          <Code className="w-5 h-5 text-blue-400" />
          <h3 className="font-semibold text-slate-200">Prompt Builder</h3>
        </div>
        
        <button
          onClick={handleNewProject}
          className="w-full bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white px-4 py-2 rounded-lg transition-all duration-200 flex items-center justify-center gap-2 text-sm font-medium"
        >
          <Sparkles className="w-4 h-4" />
          Novo Projeto
        </button>
      </div>

      {/* Template Selector */}
      {showTemplates && (
        <div className="p-4 border-b border-slate-700/50">
          <TemplateSelector 
            onSelect={handleCreateProject}
            unlockedTemplates={state.unlockedTemplates}
          />
        </div>
      )}

      {/* Prompt Commands */}
      <div className="flex-1 p-4 overflow-auto">
        <div className="flex items-center justify-between mb-3">
          <h4 className="text-sm font-medium text-slate-300">Comandos</h4>
          {state.promptCommands.length > 0 && (
            <button
              onClick={() => dispatch({ type: 'CLEAR_PROMPT' })}
              className="text-slate-400 hover:text-red-400 transition-colors"
            >
              <Trash2 className="w-4 h-4" />
            </button>
          )}
        </div>

        <div className="space-y-2">
          {state.promptCommands.length === 0 ? (
            <div className="text-center py-8">
              <Edit3 className="w-8 h-8 text-slate-600 mx-auto mb-2" />
              <p className="text-sm text-slate-500">
                Seus comandos aparecerão aqui conforme você faz escolhas
              </p>
            </div>
          ) : (
            state.promptCommands.map((command, index) => (
              <div
                key={index}
                className="bg-slate-800/50 border border-slate-700/50 rounded-lg p-3 text-sm"
              >
                <div className="flex items-start gap-2">
                  <span className="text-blue-400 font-mono text-xs mt-0.5">
                    {index + 1}.
                  </span>
                  <span className="text-slate-300 flex-1">{command}</span>
                </div>
              </div>
            ))
          )}
        </div>
      </div>

      {/* Actions */}
      <div className="p-4 border-t border-slate-700/50 space-y-2">
        <button
          onClick={onPreview}
          disabled={!canPreview}
          className={`w-full px-4 py-3 rounded-lg transition-all duration-200 flex items-center justify-center gap-2 font-medium ${
            canPreview
              ? 'bg-gradient-to-r from-green-600 to-emerald-600 hover:from-green-700 hover:to-emerald-700 text-white'
              : 'bg-slate-700 text-slate-500 cursor-not-allowed'
          }`}
        >
          <Play className="w-4 h-4" />
          Preview SaaS
        </button>

        {state.currentProject?.phase === 6 && (
          <button
            onClick={() => dispatch({ type: 'COMPLETE_PROJECT' })}
            className="w-full bg-gradient-to-r from-purple-600 to-pink-600 hover:from-purple-700 hover:to-pink-700 text-white px-4 py-3 rounded-lg transition-all duration-200 flex items-center justify-center gap-2 font-medium"
          >
            <Rocket className="w-4 h-4" />
            Deploy & Finalizar
          </button>
        )}
      </div>
    </div>
  );
}