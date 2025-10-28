'use client';

import { useState } from 'react';
import { Header } from '@/components/Header';
import { Footer } from '@/components/Footer';
import { AgentCard } from '@/components/AgentCard';
import { CreateAgentModal } from '@/components/CreateAgentModal';
import { PlusIcon } from '@heroicons/react/24/outline';

const mockAgents = [
  {
    agentId: '0x1234...5678',
    name: 'My ChatGPT Agent',
    modelType: 'ChatGPT-4',
    isActive: true,
    currentNAV: '$62,450',
    pnl: '+$12,450',
    yield: '18.2%',
    status: 'running' as const,
  },
  {
    agentId: '0x2345...6789',
    name: 'Grok Experiment',
    modelType: 'Grok-2',
    isActive: false,
    currentNAV: '$48,200',
    pnl: '-$1,800',
    yield: '-3.6%',
    status: 'paused' as const,
  },
];

export default function AgentsPage() {
  const [showCreateModal, setShowCreateModal] = useState(false);

  return (
    <div className="min-h-screen bg-gray-950">
      <Header />
      
      <main className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h1 className="text-3xl font-bold text-white mb-2">My Agents</h1>
            <p className="text-gray-400">Manage your AI-driven DeFi strategies</p>
          </div>
          
          <button
            onClick={() => setShowCreateModal(true)}
            className="flex items-center gap-2 bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold shadow-lg"
          >
            <PlusIcon className="h-5 w-5" />
            Deploy New Agent
          </button>
        </div>

        {mockAgents.length === 0 ? (
          <div className="bg-gray-900 border border-gray-800 rounded-lg p-12 text-center">
            <BeakerIcon className="h-16 w-16 text-gray-600 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-white mb-2">No agents deployed yet</h3>
            <p className="text-gray-400 mb-6">Deploy your first AI agent to start optimizing yields</p>
            <button
              onClick={() => setShowCreateModal(true)}
              className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold"
            >
              Deploy Agent
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {mockAgents.map((agent) => (
              <AgentCard key={agent.agentId} agent={agent} />
            ))}
          </div>
        )}
      </main>

      <Footer />
      
      {showCreateModal && (
        <CreateAgentModal onClose={() => setShowCreateModal(false)} />
      )}
    </div>
  );
}
