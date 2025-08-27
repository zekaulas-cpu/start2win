import React, { useState } from 'react';
import { useGame } from '../contexts/GameContext';
import { ArrowLeft, ShoppingCart, CheckSquare, GraduationCap, Calendar, Store, Users, User, Search, Bell, Settings, BarChart3, CreditCard, Package, MessageCircle, Star, TrendingUp } from 'lucide-react';

interface SaasPreviewProps {
  onBack: () => void;
}

export default function SaasPreview({ onBack }: SaasPreviewProps) {
  const { state } = useGame();
  const { currentProject } = state;
  const [activeTab, setActiveTab] = useState('dashboard');

  if (!currentProject) {
    return (
      <div className="h-full flex items-center justify-center bg-slate-900">
        <p className="text-slate-400">Nenhum projeto selecionado</p>
      </div>
    );
  }

  const getTemplateConfig = () => {
    const configs = {
      'mini-ecommerce': {
        name: 'Mini E-commerce',
        icon: ShoppingCart,
        primaryColor: 'blue',
        tabs: ['dashboard', 'produtos', 'pedidos', 'clientes'],
        features: {
          dashboard: { title: 'Dashboard', icon: BarChart3 },
          produtos: { title: 'Produtos', icon: Package },
          pedidos: { title: 'Pedidos', icon: ShoppingCart },
          clientes: { title: 'Clientes', icon: Users }
        }
      },
      'task-manager': {
        name: 'Gerenciador de Tarefas',
        icon: CheckSquare,
        primaryColor: 'green',
        tabs: ['dashboard', 'tarefas', 'projetos', 'equipe'],
        features: {
          dashboard: { title: 'Dashboard', icon: BarChart3 },
          tarefas: { title: 'Tarefas', icon: CheckSquare },
          projetos: { title: 'Projetos', icon: Package },
          equipe: { title: 'Equipe', icon: Users }
        }
      },
      'course-platform': {
        name: 'Plataforma de Cursos',
        icon: GraduationCap,
        primaryColor: 'purple',
        tabs: ['dashboard', 'cursos', 'alunos', 'analytics'],
        features: {
          dashboard: { title: 'Dashboard', icon: BarChart3 },
          cursos: { title: 'Cursos', icon: GraduationCap },
          alunos: { title: 'Alunos', icon: Users },
          analytics: { title: 'Analytics', icon: TrendingUp }
        }
      },
      'appointment-system': {
        name: 'Sistema de Agendamento',
        icon: Calendar,
        primaryColor: 'indigo',
        tabs: ['dashboard', 'agenda', 'clientes', 'servicos'],
        features: {
          dashboard: { title: 'Dashboard', icon: BarChart3 },
          agenda: { title: 'Agenda', icon: Calendar },
          clientes: { title: 'Clientes', icon: Users },
          servicos: { title: 'Serviços', icon: Package }
        }
      },
      'marketplace': {
        name: 'Marketplace',
        icon: Store,
        primaryColor: 'orange',
        tabs: ['dashboard', 'vendedores', 'produtos', 'vendas'],
        features: {
          dashboard: { title: 'Dashboard', icon: BarChart3 },
          vendedores: { title: 'Vendedores', icon: Store },
          produtos: { title: 'Produtos', icon: Package },
          vendas: { title: 'Vendas', icon: TrendingUp }
        }
      },
      'crm-system': {
        name: 'Sistema CRM',
        icon: Users,
        primaryColor: 'pink',
        tabs: ['dashboard', 'leads', 'clientes', 'vendas'],
        features: {
          dashboard: { title: 'Dashboard', icon: BarChart3 },
          leads: { title: 'Leads', icon: User },
          clientes: { title: 'Clientes', icon: Users },
          vendas: { title: 'Vendas', icon: TrendingUp }
        }
      }
    };
    return configs[currentProject.template as keyof typeof configs] || configs['mini-ecommerce'];
  };

  const getLayoutStyles = () => {
    const layouts = {
      'minimalista': {
        bg: 'bg-white',
        text: 'text-gray-900',
        sidebar: 'bg-gray-50 border-gray-200',
        card: 'bg-white border-gray-200 shadow-sm',
        primary: 'bg-gray-900 text-white hover:bg-gray-800',
        secondary: 'bg-gray-100 text-gray-900 hover:bg-gray-200'
      },
      'moderno': {
        bg: 'bg-slate-50',
        text: 'text-slate-900',
        sidebar: 'bg-white border-slate-200 shadow-lg',
        card: 'bg-white border-slate-200 shadow-md',
        primary: 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:from-blue-700 hover:to-purple-700',
        secondary: 'bg-slate-100 text-slate-900 hover:bg-slate-200'
      },
      'bold': {
        bg: 'bg-gray-900',
        text: 'text-white',
        sidebar: 'bg-gray-800 border-gray-700',
        card: 'bg-gray-800 border-gray-700',
        primary: 'bg-gradient-to-r from-red-500 to-orange-500 text-white hover:from-red-600 hover:to-orange-600',
        secondary: 'bg-gray-700 text-white hover:bg-gray-600'
      }
    };
    return layouts[currentProject.layout as keyof typeof layouts] || layouts['moderno'];
  };

  const config = getTemplateConfig();
  const styles = getLayoutStyles();

  const getDataForTab = (tab: string) => {
    const dataMap = {
      produtos: [
        { id: 1, name: 'Item Premium', status: 'Ativo', value: 'R$ 299,00', category: 'Premium' },
        { id: 2, name: 'Item Standard', status: 'Ativo', value: 'R$ 199,00', category: 'Standard' },
        { id: 3, name: 'Item Basic', status: 'Pendente', value: 'R$ 99,00', category: 'Basic' },
        { id: 4, name: 'Item Pro', status: 'Ativo', value: 'R$ 399,00', category: 'Pro' },
      ],
      pedidos: [
        { id: 1, name: 'Pedido #001', status: 'Entregue', value: 'R$ 299,00', customer: 'João Silva' },
        { id: 2, name: 'Pedido #002', status: 'Processando', value: 'R$ 199,00', customer: 'Maria Santos' },
        { id: 3, name: 'Pedido #003', status: 'Pendente', value: 'R$ 99,00', customer: 'Pedro Costa' },
        { id: 4, name: 'Pedido #004', status: 'Entregue', value: 'R$ 399,00', customer: 'Ana Lima' },
      ],
      clientes: [
        { id: 1, name: 'João Silva', status: 'Ativo', value: 'R$ 1.299,00', email: 'joao@email.com' },
        { id: 2, name: 'Maria Santos', status: 'Ativo', value: 'R$ 899,00', email: 'maria@email.com' },
        { id: 3, name: 'Pedro Costa', status: 'Inativo', value: 'R$ 299,00', email: 'pedro@email.com' },
        { id: 4, name: 'Ana Lima', status: 'Ativo', value: 'R$ 1.599,00', email: 'ana@email.com' },
      ],
      tarefas: [
        { id: 1, name: 'Implementar Login', status: 'Concluída', value: 'Alta', assignee: 'Dev Team' },
        { id: 2, name: 'Design Homepage', status: 'Em Progresso', value: 'Média', assignee: 'UI Team' },
        { id: 3, name: 'Testes Unitários', status: 'Pendente', value: 'Alta', assignee: 'QA Team' },
        { id: 4, name: 'Deploy Produção', status: 'Planejada', value: 'Crítica', assignee: 'DevOps' },
      ],
      cursos: [
        { id: 1, name: 'React Avançado', status: 'Publicado', value: 'R$ 299,00', students: '1.234 alunos' },
        { id: 2, name: 'Node.js Básico', status: 'Rascunho', value: 'R$ 199,00', students: '856 alunos' },
        { id: 3, name: 'TypeScript Pro', status: 'Publicado', value: 'R$ 399,00', students: '2.145 alunos' },
        { id: 4, name: 'Next.js Full', status: 'Em Revisão', value: 'R$ 499,00', students: '567 alunos' },
      ],
      agenda: [
        { id: 1, name: 'Consulta - João', status: 'Confirmado', value: '14:00', date: '15/01/2024' },
        { id: 2, name: 'Reunião - Maria', status: 'Pendente', value: '16:30', date: '15/01/2024' },
        { id: 3, name: 'Consulta - Pedro', status: 'Cancelado', value: '09:00', date: '16/01/2024' },
        { id: 4, name: 'Avaliação - Ana', status: 'Confirmado', value: '11:15', date: '16/01/2024' },
      ],
      vendedores: [
        { id: 1, name: 'Loja Premium', status: 'Ativo', value: 'R$ 12.450,00', products: '45 produtos' },
        { id: 2, name: 'Tech Store', status: 'Ativo', value: 'R$ 8.900,00', products: '23 produtos' },
        { id: 3, name: 'Fashion Hub', status: 'Pendente', value: 'R$ 3.200,00', products: '12 produtos' },
        { id: 4, name: 'Home & Garden', status: 'Ativo', value: 'R$ 15.600,00', products: '67 produtos' },
      ],
      leads: [
        { id: 1, name: 'João Silva', status: 'Quente', value: 'R$ 5.000,00', source: 'Website' },
        { id: 2, name: 'Maria Santos', status: 'Morno', value: 'R$ 3.500,00', source: 'Indicação' },
        { id: 3, name: 'Pedro Costa', status: 'Frio', value: 'R$ 1.200,00', source: 'Social Media' },
        { id: 4, name: 'Ana Lima', status: 'Quente', value: 'R$ 8.900,00', source: 'Google Ads' },
      ]
    };
    
    return dataMap[tab as keyof typeof dataMap] || dataMap.produtos;
  };

  const renderDashboard = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-8">
      <div className={`${styles.card} border rounded-lg p-6`}>
        <div className="flex items-center justify-between">
          <div>
            <p className={`text-sm ${styles.text} opacity-60`}>Total de Vendas</p>
            <p className={`text-2xl font-bold ${styles.text}`}>R$ 12.450</p>
          </div>
          <TrendingUp className="w-8 h-8 text-blue-500" />
        </div>
      </div>
      
      <div className={`${styles.card} border rounded-lg p-6`}>
        <div className="flex items-center justify-between">
          <div>
            <p className={`text-sm ${styles.text} opacity-60`}>Usuários Ativos</p>
            <p className={`text-2xl font-bold ${styles.text}`}>1.234</p>
          </div>
          <Users className="w-8 h-8 text-green-500" />
        </div>
      </div>
      
      <div className={`${styles.card} border rounded-lg p-6`}>
        <div className="flex items-center justify-between">
          <div>
            <p className={`text-sm ${styles.text} opacity-60`}>Conversão</p>
            <p className={`text-2xl font-bold ${styles.text}`}>3.2%</p>
          </div>
          <BarChart3 className="w-8 h-8 text-purple-500" />
        </div>
      </div>
      
      <div className={`${styles.card} border rounded-lg p-6`}>
        <div className="flex items-center justify-between">
          <div>
            <p className={`text-sm ${styles.text} opacity-60`}>Crescimento</p>
            <p className={`text-2xl font-bold ${styles.text}`}>+23%</p>
          </div>
          <Star className="w-8 h-8 text-yellow-500" />
        </div>
      </div>
    </div>
  );

  const renderContent = () => {
    const items = getDataForTab(activeTab);
    const columns = activeTab === 'produtos' ? ['Nome', 'Status', 'Preço', 'Categoria'] :
                   activeTab === 'pedidos' ? ['Pedido', 'Status', 'Valor', 'Cliente'] :
                   activeTab === 'clientes' ? ['Nome', 'Status', 'Total Gasto', 'Email'] :
                   activeTab === 'tarefas' ? ['Tarefa', 'Status', 'Prioridade', 'Responsável'] :
                   activeTab === 'cursos' ? ['Curso', 'Status', 'Preço', 'Alunos'] :
                   activeTab === 'agenda' ? ['Agendamento', 'Status', 'Horário', 'Data'] :
                   activeTab === 'vendedores' ? ['Loja', 'Status', 'Faturamento', 'Produtos'] :
                   activeTab === 'leads' ? ['Lead', 'Status', 'Valor Potencial', 'Origem'] :
                   ['Nome', 'Status', 'Valor', 'Extra'];

    const getColumnValue = (item: any, index: number) => {
      const keys = Object.keys(item);
      if (index === 0) return item.name;
      if (index === 1) return item.status;
      if (index === 2) return item.value;
      if (index === 3) return item[keys[4]] || item.category || item.customer || item.email || item.assignee || item.students || item.date || item.products || item.source;
      return '';
    };

    return (
      <div className={`${styles.card} border rounded-lg overflow-hidden`}>
        <div className="p-6 border-b">
          <h3 className={`text-lg font-semibold ${styles.text}`}>
            {config.features[activeTab as keyof typeof config.features]?.title || 'Dados'}
          </h3>
        </div>
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className={`${styles.secondary}`}>
              <tr>
                {columns.map((column, index) => (
                  <th key={index} className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">
                    {column}
                  </th>
                ))}
                <th className="px-6 py-3 text-left text-xs font-medium uppercase tracking-wider">Ações</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200">
              {items.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50">
                  {columns.map((_, index) => (
                    <td key={index} className={`px-6 py-4 whitespace-nowrap ${styles.text}`}>
                      {index === 1 ? (
                        <span className={`px-2 py-1 text-xs rounded-full ${
                          item.status === 'Ativo' || item.status === 'Entregue' || item.status === 'Confirmado' || item.status === 'Concluída' || item.status === 'Publicado' || item.status === 'Quente'
                            ? 'bg-green-100 text-green-800' 
                            : item.status === 'Processando' || item.status === 'Em Progresso' || item.status === 'Morno' || item.status === 'Em Revisão'
                            ? 'bg-blue-100 text-blue-800'
                            : item.status === 'Pendente' || item.status === 'Planejada' || item.status === 'Rascunho' || item.status === 'Frio'
                            ? 'bg-yellow-100 text-yellow-800'
                            : 'bg-red-100 text-red-800'
                        }`}>
                          {item.status}
                        </span>
                      ) : (
                        getColumnValue(item, index)
                      )}
                    </td>
                  ))}
                  <td className="px-6 py-4 whitespace-nowrap">
                    <button className={`${styles.primary} px-3 py-1 rounded text-sm transition-colors`}>
                      Editar
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    );
  };

  const hasFeature = (feature: string) => {
    return currentProject.features.includes(feature);
  };

  return (
    <div className={`h-full ${styles.bg} ${styles.text}`}>
      {/* Header */}
      <header className={`${styles.sidebar} border-b px-6 py-4`}>
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-4">
            <button
              onClick={onBack}
              className={`${styles.secondary} p-2 rounded-lg transition-colors`}
            >
              <ArrowLeft className="w-5 h-5" />
            </button>
            <div className="flex items-center gap-3">
              <config.icon className="w-8 h-8 text-blue-500" />
              <div>
                <h1 className={`text-xl font-bold ${styles.text}`}>{config.name}</h1>
                <p className={`text-sm ${styles.text} opacity-60`}>Preview do SaaS</p>
              </div>
            </div>
          </div>
          
          <div className="flex items-center gap-3">
            {hasFeature('notificacoes') && (
              <button className={`${styles.secondary} p-2 rounded-lg relative`}>
                <Bell className="w-5 h-5" />
                <div className="absolute -top-1 -right-1 w-3 h-3 bg-red-500 rounded-full"></div>
              </button>
            )}
            <button className={`${styles.secondary} p-2 rounded-lg`}>
              <Settings className="w-5 h-5" />
            </button>
            <div className={`w-8 h-8 ${styles.primary} rounded-full flex items-center justify-center`}>
              <User className="w-4 h-4" />
            </div>
          </div>
        </div>
      </header>

      <div className="flex h-[calc(100%-80px)]">
        {/* Sidebar */}
        <aside className={`w-64 ${styles.sidebar} border-r`}>
          <nav className="p-4">
            <div className="space-y-2">
              {config.tabs.map((tab) => {
                const feature = config.features[tab as keyof typeof config.features];
                const Icon = feature.icon;
                
                return (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`w-full flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                      activeTab === tab
                        ? styles.primary
                        : `${styles.secondary}`
                    }`}
                  >
                    <Icon className="w-5 h-5" />
                    <span className="font-medium">{feature.title}</span>
                  </button>
                );
              })}
            </div>
            
            {/* Features Adicionais */}
            {currentProject.features.length > 0 && (
              <div className="mt-8">
                <h3 className={`text-sm font-medium ${styles.text} opacity-60 mb-3 px-4`}>
                  Funcionalidades Ativas
                </h3>
                <div className="space-y-1">
                  {currentProject.features.map((feature) => (
                    <div
                      key={feature}
                      className={`px-4 py-2 text-sm ${styles.text} opacity-80 flex items-center gap-2`}
                    >
                      <div className="w-2 h-2 bg-green-400 rounded-full"></div>
                      {feature}
                    </div>
                  ))}
                </div>
              </div>
            )}
          </nav>
        </aside>

        {/* Main Content */}
        <main className="flex-1 overflow-auto">
          <div className="p-6">
            {/* Search Bar */}
            <div className="mb-6">
              <div className="relative max-w-md">
                <Search className={`absolute left-3 top-1/2 transform -translate-y-1/2 w-4 h-4 ${styles.text} opacity-40`} />
                <input
                  type="text"
                  placeholder="Buscar..."
                  className={`w-full pl-10 pr-4 py-2 ${styles.card} border rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500`}
                />
              </div>
            </div>

            {/* Dashboard Cards */}
            {activeTab === 'dashboard' && renderDashboard()}

            {/* Content Table */}
            {renderContent()}

            {/* Features Demo */}
            {hasFeature('checkout') && (
              <div className={`${styles.card} border rounded-lg p-6 mt-6`}>
                <h3 className={`text-lg font-semibold ${styles.text} mb-4 flex items-center gap-2`}>
                  <CreditCard className="w-6 h-6 text-green-500" />
                  Sistema de Checkout Ativo
                </h3>
                <div className="flex items-center gap-4">
                  <button className={`${styles.primary} px-6 py-2 rounded-lg transition-colors`}>
                    Processar Pagamento
                  </button>
                  <span className={`text-sm ${styles.text} opacity-60`}>
                    Gateway de pagamento integrado e funcionando
                  </span>
                </div>
              </div>
            )}

            {hasFeature('chat') && (
              <div className={`${styles.card} border rounded-lg p-6 mt-6`}>
                <h3 className={`text-lg font-semibold ${styles.text} mb-4 flex items-center gap-2`}>
                  <MessageCircle className="w-6 h-6 text-blue-500" />
                  Chat em Tempo Real Ativo
                </h3>
                <div className="bg-gray-100 rounded-lg p-4 mb-4">
                  <div className="space-y-2">
                    <div className="flex items-start gap-2">
                      <div className="w-6 h-6 bg-blue-500 rounded-full flex items-center justify-center">
                        <span className="text-xs text-white">U</span>
                      </div>
                      <div className="bg-white rounded-lg px-3 py-2 text-sm">
                        Olá! Como posso ajudar?
                      </div>
                    </div>
                    <div className="flex items-start gap-2 justify-end">
                      <div className="bg-blue-500 text-white rounded-lg px-3 py-2 text-sm">
                        Preciso de suporte técnico
                      </div>
                      <div className="w-6 h-6 bg-gray-500 rounded-full flex items-center justify-center">
                        <span className="text-xs text-white">V</span>
                      </div>
                    </div>
                  </div>
                </div>
                <div className="flex gap-2">
                  <input 
                    type="text" 
                    placeholder="Digite sua mensagem..." 
                    className="flex-1 px-3 py-2 border rounded-lg"
                  />
                  <button className={`${styles.primary} px-4 py-2 rounded-lg transition-colors`}>
                    Enviar
                  </button>
                </div>
              </div>
            )}

            {hasFeature('analytics') && (
              <div className={`${styles.card} border rounded-lg p-6 mt-6`}>
                <h3 className={`text-lg font-semibold ${styles.text} mb-4 flex items-center gap-2`}>
                  <BarChart3 className="w-6 h-6 text-purple-500" />
                  Analytics Avançado Ativo
                </h3>
                <div className="grid grid-cols-3 gap-4 mb-4">
                  <div className="text-center p-4 bg-blue-50 rounded-lg">
                    <div className="text-2xl font-bold text-blue-600">85%</div>
                    <div className="text-sm text-gray-600">Satisfação</div>
                  </div>
                  <div className="text-center p-4 bg-green-50 rounded-lg">
                    <div className="text-2xl font-bold text-green-600">2.4s</div>
                    <div className="text-sm text-gray-600">Tempo de Carregamento</div>
                  </div>
                  <div className="text-center p-4 bg-purple-50 rounded-lg">
                    <div className="text-2xl font-bold text-purple-600">99.9%</div>
                    <div className="text-sm text-gray-600">Uptime</div>
                  </div>
                </div>
                <div className="h-32 bg-gradient-to-r from-blue-100 to-purple-100 rounded-lg flex items-center justify-center">
                  <span className="text-gray-600">📊 Gráfico de Performance em Tempo Real</span>
                </div>
              </div>
            )}

            {hasFeature('estoque') && (
              <div className={`${styles.card} border rounded-lg p-6 mt-6`}>
                <h3 className={`text-lg font-semibold ${styles.text} mb-4 flex items-center gap-2`}>
                  <Package className="w-6 h-6 text-orange-500" />
                  Controle de Estoque Ativo
                </h3>
                <div className="grid grid-cols-4 gap-4">
                  <div className="text-center">
                    <div className="text-xl font-bold text-green-600">1.234</div>
                    <div className="text-sm text-gray-600">Em Estoque</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xl font-bold text-yellow-600">45</div>
                    <div className="text-sm text-gray-600">Estoque Baixo</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xl font-bold text-red-600">12</div>
                    <div className="text-sm text-gray-600">Sem Estoque</div>
                  </div>
                  <div className="text-center">
                    <div className="text-xl font-bold text-blue-600">89</div>
                    <div className="text-sm text-gray-600">Pedidos Pendentes</div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </main>
      </div>
    </div>
  );
}