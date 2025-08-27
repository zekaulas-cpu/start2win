import React from 'react';
import { useGame } from '../../contexts/GameContext';
import { Database, ArrowRight, Check } from 'lucide-react';

const tables = [
  {
    id: 'usuarios',
    name: 'Usuários',
    description: 'Gerenciar contas de usuários',
    columns: ['id', 'email', 'senha', 'nome', 'created_at'],
    essential: true
  },
  {
    id: 'produtos',
    name: 'Produtos',
    description: 'Catálogo de produtos/serviços',
    columns: ['id', 'nome', 'preco', 'descricao', 'categoria'],
    essential: false
  },
  {
    id: 'pedidos',
    name: 'Pedidos',
    description: 'Histórico de transações',
    columns: ['id', 'usuario_id', 'total', 'status', 'created_at'],
    essential: false
  },
  {
    id: 'cursos',
    name: 'Cursos',
    description: 'Conteúdo educacional',
    columns: ['id', 'titulo', 'descricao', 'preco', 'instrutor'],
    essential: false
  },
  {
    id: 'agendamentos',
    name: 'Agendamentos',
    description: 'Sistema de reservas',
    columns: ['id', 'usuario_id', 'data', 'hora', 'status'],
    essential: false
  },
  {
    id: 'comissoes',
    name: 'Comissões',
    description: 'Controle de vendas e comissões',
    columns: ['id', 'vendedor_id', 'valor', 'percentual', 'status'],
    essential: false
  }
];

export default function PhaseThree() {
  const { state, dispatch } = useGame();
  const selectedTables = state.currentProject?.tables || [];

  const handleToggleTable = (tableId: string) => {
    if (selectedTables.includes(tableId)) {
      // Remove table (não implementado para simplificar)
      return;
    } else {
      dispatch({ type: 'ADD_TABLE', payload: tableId });
    }
  };

  const handleAdvancePhase = () => {
    if (selectedTables.length > 0) {
      dispatch({ type: 'ADVANCE_PHASE' });
      dispatch({ type: 'ADD_XP', payload: 20 });
    }
  };

  return (
    <div className="max-w-4xl mx-auto">
      <div className="text-center mb-8">
        <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
          Fase 3: Tabelas & Banco de Dados
        </h2>
        <p className="text-slate-400">
          Selecione as tabelas necessárias para seu SaaS (múltipla seleção)
        </p>
      </div>

      <div className="grid md:grid-cols-2 gap-4 mb-8">
        {tables.map((table) => {
          const isSelected = selectedTables.includes(table.id);
          
          return (
            <button
              key={table.id}
              onClick={() => handleToggleTable(table.id)}
              className={`p-4 rounded-xl border-2 transition-all duration-300 text-left card-hover ${
                isSelected
                  ? 'border-green-500 bg-green-500/10'
                  : 'border-slate-700 bg-slate-800/50 hover:border-slate-600'
              }`}
            >
              <div className="flex items-start justify-between mb-3">
                <div className="flex items-center gap-3">
                  <Database className="w-5 h-5 text-blue-400" />
                  <div>
                    <h3 className="font-semibold text-slate-200">{table.name}</h3>
                    {table.essential && (
                      <span className="text-xs bg-orange-500/20 text-orange-400 px-2 py-0.5 rounded-full">
                        Essencial
                      </span>
                    )}
                  </div>
                </div>
                {isSelected && (
                  <Check className="w-5 h-5 text-green-400" />
                )}
              </div>
              
              <p className="text-slate-400 text-sm mb-3">{table.description}</p>
              
              <div className="bg-slate-900/50 rounded-lg p-3">
                <p className="text-xs text-slate-500 mb-2">Colunas:</p>
                <div className="flex flex-wrap gap-1">
                  {table.columns.map((column) => (
                    <span
                      key={column}
                      className="text-xs bg-slate-700 text-slate-300 px-2 py-1 rounded"
                    >
                      {column}
                    </span>
                  ))}
                </div>
              </div>
            </button>
          );
        })}
      </div>

      {selectedTables.length > 0 && (
        <div className="bg-slate-800/50 border border-slate-700/50 rounded-xl p-6 mb-8">
          <h3 className="font-semibold text-slate-200 mb-4">Tabelas Selecionadas:</h3>
          <div className="flex flex-wrap gap-2">
            {selectedTables.map((tableId) => {
              const table = tables.find(t => t.id === tableId);
              return (
                <span
                  key={tableId}
                  className="bg-green-500/20 text-green-400 px-3 py-1 rounded-full text-sm"
                >
                  {table?.name}
                </span>
              );
            })}
          </div>
        </div>
      )}

      <div className="text-center">
        <button
          onClick={handleAdvancePhase}
          disabled={selectedTables.length === 0}
          className={`px-8 py-3 rounded-lg transition-all duration-200 flex items-center gap-2 mx-auto font-medium ${
            selectedTables.length > 0
              ? 'bg-gradient-to-r from-blue-600 to-purple-600 hover:from-blue-700 hover:to-purple-700 text-white'
              : 'bg-slate-700 text-slate-500 cursor-not-allowed'
          }`}
        >
          Continuar para Features
          <ArrowRight className="w-4 h-4" />
        </button>
      </div>
    </div>
  );
}