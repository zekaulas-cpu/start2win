import React, { createContext, useContext, useReducer, useEffect } from 'react';

interface User {
  id: string;
  email: string;
  xp: number;
  level: number;
  coins: number;
}

interface Project {
  id: string;
  userId: string;
  template: string;
  difficulty: string;
  phase: number;
  layout?: string;
  tables: string[];
  features: string[];
  createdAt: Date;
}

interface GameState {
  user: User;
  currentProject: Project | null;
  projects: Project[];
  promptCommands: string[];
  unlockedTemplates: string[];
  unlockedFeatures: string[];
}

type GameAction = 
  | { type: 'CREATE_PROJECT'; payload: { template: string; difficulty: string } }
  | { type: 'ADVANCE_PHASE' }
  | { type: 'SET_LAYOUT'; payload: string }
  | { type: 'ADD_TABLE'; payload: string }
  | { type: 'ADD_FEATURE'; payload: string }
  | { type: 'ADD_PROMPT_COMMAND'; payload: string }
  | { type: 'CLEAR_PROMPT' }
  | { type: 'COMPLETE_PROJECT' }
  | { type: 'ADD_XP'; payload: number }
  | { type: 'ADD_COINS'; payload: number }
  | { type: 'UNLOCK_TEMPLATE'; payload: string }
  | { type: 'UNLOCK_FEATURE'; payload: string }
  | { type: 'LOAD_SAVED_STATE'; payload: GameState };

const initialState: GameState = {
  user: {
    id: '1',
    email: 'player@start2win.com',
    xp: 0,
    level: 1,
    coins: 100
  },
  currentProject: null,
  projects: [],
  promptCommands: [],
  unlockedTemplates: ['mini-ecommerce', 'task-manager'],
  unlockedFeatures: ['login', 'crud', 'checkout']
};

function gameReducer(state: GameState, action: GameAction): GameState {
  switch (action.type) {
    case 'CREATE_PROJECT':
      const newProject: Project = {
        id: Date.now().toString(),
        userId: state.user.id,
        template: action.payload.template,
        difficulty: action.payload.difficulty,
        phase: 1,
        tables: [],
        features: [],
        createdAt: new Date()
      };
      return {
        ...state,
        currentProject: newProject,
        promptCommands: [`Criar projeto ${action.payload.template} com dificuldade ${action.payload.difficulty}`]
      };

    case 'ADVANCE_PHASE':
      if (!state.currentProject) return state;
      return {
        ...state,
        currentProject: {
          ...state.currentProject,
          phase: Math.min(state.currentProject.phase + 1, 6)
        }
      };

    case 'SET_LAYOUT':
      if (!state.currentProject) return state;
      return {
        ...state,
        currentProject: {
          ...state.currentProject,
          layout: action.payload
        },
        promptCommands: [...state.promptCommands, `Aplicar layout ${action.payload}`]
      };

    case 'ADD_TABLE':
      if (!state.currentProject) return state;
      return {
        ...state,
        currentProject: {
          ...state.currentProject,
          tables: [...state.currentProject.tables, action.payload]
        },
        promptCommands: [...state.promptCommands, `Criar tabela ${action.payload}`]
      };

    case 'ADD_FEATURE':
      if (!state.currentProject) return state;
      return {
        ...state,
        currentProject: {
          ...state.currentProject,
          features: [...state.currentProject.features, action.payload]
        },
        promptCommands: [...state.promptCommands, `Adicionar funcionalidade: ${action.payload}`]
      };

    case 'ADD_PROMPT_COMMAND':
      return {
        ...state,
        promptCommands: [...state.promptCommands, action.payload]
      };

    case 'CLEAR_PROMPT':
      return {
        ...state,
        promptCommands: []
      };

    case 'COMPLETE_PROJECT':
      if (!state.currentProject) return state;
      const xpGained = state.currentProject.difficulty === 'iniciante' ? 50 : 
                      state.currentProject.difficulty === 'medio' ? 100 : 200;
      const totalXp = state.user.xp + xpGained;
      const newLevel = Math.floor(totalXp / 100) + 1;
      
      // Desbloquear novos templates baseado no nível
      let newUnlockedTemplates = [...state.unlockedTemplates];
      if (newLevel >= 2 && !newUnlockedTemplates.includes('course-platform')) {
        newUnlockedTemplates.push('course-platform');
      }
      if (newLevel >= 4 && !newUnlockedTemplates.includes('appointment-system')) {
        newUnlockedTemplates.push('appointment-system');
      }
      if (newLevel >= 6 && !newUnlockedTemplates.includes('marketplace')) {
        newUnlockedTemplates.push('marketplace');
      }
      if (newLevel >= 8 && !newUnlockedTemplates.includes('crm-system')) {
        newUnlockedTemplates.push('crm-system');
      }
      
      return {
        ...state,
        user: {
          ...state.user,
          xp: totalXp,
          level: newLevel,
          coins: state.user.coins + 50
        },
        projects: [...state.projects, state.currentProject],
        currentProject: null,
        promptCommands: [],
        unlockedTemplates: newUnlockedTemplates
      };

    case 'ADD_XP':
      const newXp = state.user.xp + action.payload;
      const calculatedLevel = Math.floor(newXp / 100) + 1;
      
      // Desbloquear templates baseado no XP
      let updatedUnlockedTemplates = [...state.unlockedTemplates];
      if (newXp >= 50 && !updatedUnlockedTemplates.includes('course-platform')) {
        updatedUnlockedTemplates.push('course-platform');
      }
      if (newXp >= 150 && !updatedUnlockedTemplates.includes('appointment-system')) {
        updatedUnlockedTemplates.push('appointment-system');
      }
      if (newXp >= 300 && !updatedUnlockedTemplates.includes('marketplace')) {
        updatedUnlockedTemplates.push('marketplace');
      }
      if (newXp >= 400 && !updatedUnlockedTemplates.includes('crm-system')) {
        updatedUnlockedTemplates.push('crm-system');
      }
      
      return {
        ...state,
        user: {
          ...state.user,
          xp: newXp,
          level: calculatedLevel
        },
        unlockedTemplates: updatedUnlockedTemplates
      };

    case 'ADD_COINS':
      return {
        ...state,
        user: {
          ...state.user,
          coins: state.user.coins + action.payload
        }
      };

    case 'UNLOCK_TEMPLATE':
      return {
        ...state,
        unlockedTemplates: [...state.unlockedTemplates, action.payload]
      };

    case 'UNLOCK_FEATURE':
      return {
        ...state,
        unlockedFeatures: [...state.unlockedFeatures, action.payload]
      };

    default:
      return state;
  }
}

const GameContext = createContext<{
  state: GameState;
  dispatch: React.Dispatch<GameAction>;
} | null>(null);

export function GameProvider({ children }: { children: React.ReactNode }) {
  const [state, dispatch] = useReducer(gameReducer, initialState);

  // Salvar no localStorage
  useEffect(() => {
    localStorage.setItem('start2win-game-state', JSON.stringify(state));
  }, [state]);

  // Carregar do localStorage
  useEffect(() => {
    const saved = localStorage.getItem('start2win-game-state');
    if (saved) {
      try {
        const parsedState = JSON.parse(saved);
        // Aplicar estado salvo (simplificado para este exemplo)
      } catch (error) {
        console.error('Erro ao carregar estado salvo:', error);
      }
    }
  }, []);

  return (
    <GameContext.Provider value={{ state, dispatch }}>
      {children}
    </GameContext.Provider>
  );
}

export function useGame() {
  const context = useContext(GameContext);
  if (!context) {
    throw new Error('useGame deve ser usado dentro de GameProvider');
  }
  return context;
}