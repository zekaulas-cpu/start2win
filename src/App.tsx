import React, { useState, useEffect } from 'react';
import { GameProvider } from './contexts/GameContext';
import GameBoard from './components/GameBoard';
import PromptSidebar from './components/PromptSidebar';
import SaasPreview from './components/SaasPreview';
import UserProfile from './components/UserProfile';
import { Sparkles } from 'lucide-react';

function App() {
  const [showPreview, setShowPreview] = useState(false);

  return (
    <GameProvider>
      <div className="min-h-screen gradient-bg">
        {/* Header */}
        <header className="border-b border-slate-700/50 glass-effect">
          <div className="container mx-auto px-4 py-4 flex items-center justify-between">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-600 rounded-lg flex items-center justify-center">
                <Sparkles className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
                  Start2Win SaaS Builder
                </h1>
                <p className="text-sm text-slate-400">Construa seu SaaS dos sonhos</p>
              </div>
            </div>
            <UserProfile />
          </div>
        </header>

        <div className="flex h-[calc(100vh-80px)]">
          {/* Prompt Sidebar - Esquerda */}
          <PromptSidebar onPreview={() => setShowPreview(true)} />
          
          {/* Main Content */}
          <main className="flex-1 overflow-hidden">
            {showPreview ? (
              <SaasPreview onBack={() => setShowPreview(false)} />
            ) : (
              <GameBoard />
            )}
          </main>
        </div>
      </div>
    </GameProvider>
  );
}

export default App;