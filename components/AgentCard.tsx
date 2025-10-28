'use client';

import { CpuChipIcon, PlayIcon, PauseIcon } from '@heroicons/react/24/outline';

interface AgentCardProps {
  agent: {
    agentId: string;
    name: string;
    modelType: string;
    isActive: boolean;
    currentNAV: string;
    pnl: string;
    yield: string;
    status: 'running' | 'paused' | 'completed' | 'error';
  };
}

export function AgentCard({ agent }: AgentCardProps) {
  const statusColors = {
    running: 'bg-green-500',
    paused: 'bg-blue-500',
    completed: 'bg-gray-500',
    error: 'bg-red-500',
  };

  const isProfitable = agent.pnl.startsWith('+');

  return (
    <div className="bg-gray-900 border border-gray-800 rounded-lg p-6 hover:border-blue-500 transition-colors">
      <div className="flex items-start justify-between mb-4">
        <div className="flex items-center gap-3">
          <div className="bg-gray-800 p-3 rounded-lg">
            <CpuChipIcon className="h-6 w-6 text-blue-500" />
          </div>
          <div>
            <h3 className="text-lg font-semibold text-white">{agent.name}</h3>
            <p className="text-sm text-gray-400">{agent.modelType}</p>
          </div>
        </div>
        
        <div className={`h-3 w-3 rounded-full ${statusColors[agent.status]}`}></div>
      </div>

      <div className="space-y-3 mb-4">
        <div className="flex justify-between items-center">
          <span className="text-gray-400 text-sm">NAV</span>
          <span className="text-white font-semibold">{agent.currentNAV}</span>
        </div>
        
        <div className="flex justify-between items-center">
          <span className="text-gray-400 text-sm">PNL</span>
          <span className={`font-semibold ${isProfitable ? 'text-green-500' : 'text-red-500'}`}>
            {agent.pnl}
          </span>
        </div>
        
        <div className="flex justify-between items-center">
          <span className="text-gray-400 text-sm">Yield</span>
          <span className={`font-semibold ${isProfitable ? 'text-green-500' : 'text-red-500'}`}>
            {agent.yield}
          </span>
        </div>
      </div>

      <div className="pt-4 border-t border-gray-800 flex gap-2">
        <button className="flex-1 bg-gray-800 hover:bg-gray-700 text-white px-4 py-2 rounded-lg text-sm font-medium">
          View Details
        </button>
        <button className="bg-gray-800 hover:bg-gray-700 text-white p-2 rounded-lg">
          {agent.status === 'running' ? (
            <PauseIcon className="h-5 w-5" />
          ) : (
            <PlayIcon className="h-5 w-5" />
          )}
        </button>
      </div>
    </div>
  );
}
