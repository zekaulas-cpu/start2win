import React from 'react';
import { useGame } from '../contexts/GameContext';
import { ShoppingCart, CheckSquare, GraduationCap, Calendar, Store, Users, Lock } from 'lucide-react';

interface TemplateSelectorProps {
  onSelect: (template: string, difficulty: string) => void;
  unlockedTemplates: string[];
}

const templates = [
  {
    id: 'mini-ecommerce',
    name: 'Mini E-commerce',
    icon: ShoppingCart,
    description: 'Loja online simples com produtos e carrinho',
    difficulty: 'iniciante',
    xpRequired: 0
  },
  {
    id: 'task-manager',
    name: 'Gerenciador de Tarefas',
    icon: CheckSquare,
    description: 'Sistema de tarefas com status e prioridades',
    difficulty: 'iniciante',
    xpRequired: 0
  },
  {
    id: 'course-platform',
    name: 'Plataforma de Cursos',
    icon: GraduationCap,
    description: 'Sistema de cursos online com vídeos',
    difficulty: 'medio',
    xpRequired: 50
  },
  {
    id: 'appointment-system',
    name: 'Sistema de Agendamento',
    icon: Calendar,
    description: 'Agendamento de consultas e serviços',
    difficulty: 'medio',
    xpRequired: 150
  },
  {
    id: 'marketplace',
    name: 'Marketplace',
    icon: Store,
    description: 'Plataforma multi-vendedor completa',
    difficulty: 'avancado',
    xpRequired: 300
  },
  {
    id: 'crm-system',
    name: 'Sistema CRM',
    icon: Users,
    description: 'Gestão de clientes e vendas',
    difficulty: 'avancado',
    xpRequired: 400
  }
];

export default function TemplateSelector({ onSelect, unlockedTemplates }: TemplateSelectorProps) {
  const { state } = useGame();
  const userXp = state.user.xp;
  
  return (
    <div>
      <h4 className="text-sm font-medium text-slate-300 mb-3">Escolha um Template</h4>
      <div className="space-y-2">
        {templates.map((template) => {
          const isUnlocked = unlockedTemplates.includes(template.id) || userXp >= template.xpRequired;
          const Icon = template.icon;
          
          return (
            <button
              key={template.id}
              onClick={() => isUnlocked && onSelect(template.id, template.difficulty)}
              disabled={!isUnlocked}
              className={`w-full p-3 rounded-lg border text-left transition-all duration-200 ${
                isUnlocked
                  ? 'border-slate-600 hover:border-blue-500 hover:bg-slate-800/50 cursor-pointer'
                  : 'border-slate-700 bg-slate-800/30 cursor-not-allowed opacity-50'
              }`}
            >
              <div className="flex items-start gap-3">
                <div className={`w-8 h-8 rounded-lg flex items-center justify-center ${
                  isUnlocked ? 'bg-blue-500/20 text-blue-400' : 'bg-slate-700 text-slate-500'
                }`}>
                  {isUnlocked ? <Icon className="w-4 h-4" /> : <Lock className="w-4 h-4" />}
                </div>
                <div className="flex-1 min-w-0">
                  <div className="flex items-center gap-2 mb-1">
                    <h5 className="font-medium text-sm text-slate-200">{template.name}</h5>
                    <span className={`px-2 py-0.5 rounded-full text-xs font-medium ${
                      template.difficulty === 'iniciante' ? 'bg-green-500/20 text-green-400' :
                      template.difficulty === 'medio' ? 'bg-yellow-500/20 text-yellow-400' :
                      'bg-red-500/20 text-red-400'
                    }`}>
                      {template.difficulty}
                    </span>
                  </div>
                  <p className="text-xs text-slate-400 mb-1">{template.description}</p>
                  {!isUnlocked && (
                    <p className="text-xs text-slate-500">
                      Requer {template.xpRequired} XP
                    </p>
                  )}
                </div>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}