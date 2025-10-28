'use client';

import { useState } from 'react';
import { XMarkIcon } from '@heroicons/react/24/outline';
import { useAccount, useWriteContract, useWaitForTransactionReceipt } from 'wagmi';
import { parseEther } from 'viem';
import { AGENT_REGISTRY_ADDRESS, AGENT_REGISTRY_ABI } from '@/lib/contracts';

interface CreateAgentModalProps {
  onClose: () => void;
}

export function CreateAgentModal({ onClose }: CreateAgentModalProps) {
  const { address } = useAccount();
  const [name, setName] = useState('');
  const [modelType, setModelType] = useState('ChatGPT-4');
  const [initialCapital, setInitialCapital] = useState('1');

  const { writeContract, data: hash, isPending } = useWriteContract();
  const { isLoading: isConfirming } = useWaitForTransactionReceipt({ hash });

  const handleDeploy = async () => {
    if (!address) return;

    try {
      writeContract({
        address: AGENT_REGISTRY_ADDRESS,
        abi: AGENT_REGISTRY_ABI,
        functionName: 'deployAgent',
        args: [name, modelType, '0x0000000000000000000000000000000000000000000000000000000000000000'],
        value: parseEther(initialCapital),
      });
    } catch (error) {
      console.error('Error deploying agent:', error);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-75 flex items-center justify-center z-50 p-4">
      <div className="bg-gray-900 border border-gray-800 rounded-lg max-w-md w-full p-6">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white">Deploy New Agent</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white"
          >
            <XMarkIcon className="h-6 w-6" />
          </button>
        </div>

        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Agent Name
            </label>
            <input
              type="text"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="My AI Agent"
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              AI Model
            </label>
            <select
              value={modelType}
              onChange={(e) => setModelType(e.target.value)}
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500"
            >
              <option value="ChatGPT-4">ChatGPT-4</option>
              <option value="Grok-2">Grok-2</option>
              <option value="DeepSeek-V3">DeepSeek-V3</option>
            </select>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-300 mb-2">
              Initial Capital (OKB)
            </label>
            <input
              type="number"
              value={initialCapital}
              onChange={(e) => setInitialCapital(e.target.value)}
              placeholder="1.0"
              step="0.1"
              min="0.1"
              className="w-full bg-gray-800 border border-gray-700 rounded-lg px-4 py-2 text-white placeholder-gray-500 focus:outline-none focus:border-blue-500"
            />
          </div>

          <div className="bg-gray-800 border border-gray-700 rounded-lg p-4">
            <h3 className="text-sm font-semibold text-white mb-2">Strategy Profile</h3>
            <p className="text-xs text-gray-400 mb-2">Default Conservative Profile</p>
            <ul className="text-xs text-gray-400 space-y-1">
              <li>• Max position size: 20%</li>
              <li>• Stop loss: -5%</li>
              <li>• Rebalance threshold: 10%</li>
            </ul>
          </div>

          {!address && (
            <div className="bg-blue-500 bg-opacity-10 border border-blue-500 rounded-lg p-4">
              <p className="text-sm text-blue-500">
                Please connect your wallet to deploy an agent
              </p>
            </div>
          )}

          <div className="flex gap-3 pt-4">
            <button
              onClick={onClose}
              className="flex-1 bg-gray-800 hover:bg-gray-700 text-white px-6 py-3 rounded-lg font-semibold"
            >
              Cancel
            </button>
            <button
              onClick={handleDeploy}
              disabled={!address || isPending || isConfirming || !name}
              className="flex-1 bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {isPending || isConfirming ? 'Deploying...' : 'Deploy Agent'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
