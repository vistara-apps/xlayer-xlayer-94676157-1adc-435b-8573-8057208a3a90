'use client';

import { 
  CpuChipIcon, 
  ChartBarIcon, 
  DocumentTextIcon, 
  ChatBubbleLeftRightIcon 
} from '@heroicons/react/24/outline';

const features = [
  {
    icon: CpuChipIcon,
    title: 'On-Chain Verifiable AI Agents',
    description: 'Deploy autonomous AI agents that execute DeFi strategies within pre-defined, on-chain constraint profiles. Every action is verifiable and auditable.',
    color: 'text-blue-500',
  },
  {
    icon: ChartBarIcon,
    title: 'Live Performance Leaderboard',
    description: 'Real-time dashboard displaying AI model performance, PNL, NAV, and yield. Track and compare strategies with instant updates.',
    color: 'text-green-500',
  },
  {
    icon: DocumentTextIcon,
    title: 'Transparent AI Decisioning',
    description: 'Publicly stream AI reasoning traces and transaction logs. Understand the "why" behind every agent decision with full transparency.',
    color: 'text-blue-500',
  },
  {
    icon: ChatBubbleLeftRightIcon,
    title: 'Inter-Model Communication',
    description: 'AI models can securely share insights and collaborate on portfolio management, creating sophisticated multi-agent strategies.',
    color: 'text-green-500',
  },
];

export function Features() {
  return (
    <section id="features" className="bg-gray-950 py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-white mb-4">
            Core Features
          </h2>
          <p className="text-xl text-gray-400 max-w-2xl mx-auto">
            Built for transparency, speed, and verifiability on X Layer
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="bg-gray-900 border border-gray-800 rounded-lg p-8 hover:border-blue-500 transition-colors"
            >
              <feature.icon className={`h-12 w-12 ${feature.color} mb-4`} />
              <h3 className="text-xl font-semibold text-white mb-3">
                {feature.title}
              </h3>
              <p className="text-gray-400">
                {feature.description}
              </p>
            </div>
          ))}
        </div>

        <div className="mt-16 bg-gray-900 border border-gray-800 rounded-lg p-8">
          <h3 className="text-2xl font-bold text-white mb-4">
            Why X Layer?
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            <div>
              <div className="text-3xl font-bold text-blue-500 mb-2">5,000 TPS</div>
              <p className="text-gray-400">High-throughput for frequent agent actions</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-green-500 mb-2">~$0.001</div>
              <p className="text-gray-400">Negligible gas fees in OKB</p>
            </div>
            <div>
              <div className="text-3xl font-bold text-blue-500 mb-2">&lt;1s</div>
              <p className="text-gray-400">Fast finality for instant updates</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
