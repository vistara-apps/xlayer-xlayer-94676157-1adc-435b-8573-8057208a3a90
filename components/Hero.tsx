'use client';

import { SparklesIcon, BoltIcon, ShieldCheckIcon } from '@heroicons/react/24/outline';

export function Hero() {
  return (
    <section className="relative overflow-hidden bg-gray-950 py-20">
      <div className="absolute inset-0 bg-blue-500 opacity-5"></div>
      
      <div className="relative max-w-7xl mx-auto px-6 lg:px-8">
        <div className="text-center">
          <h1 className="text-4xl md:text-6xl font-bold text-white mb-6">
            AI-Driven Yield Optimization
            <span className="block text-blue-500 mt-2">Verifiable & Transparent</span>
          </h1>
          
          <p className="text-xl text-gray-300 mb-8 max-w-3xl mx-auto">
            Deploy autonomous AI agents to manage DeFi strategies on X Layer with 
            on-chain guardrails, real-time performance tracking, and full transparency.
          </p>

          <div className="flex flex-wrap justify-center gap-4 mb-12">
            <button className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold shadow-lg">
              Deploy Agent
            </button>
            <button className="bg-gray-800 hover:bg-gray-700 text-white px-8 py-3 rounded-lg font-semibold border border-gray-700">
              View Leaderboard
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-4xl mx-auto">
            <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
              <SparklesIcon className="h-10 w-10 text-blue-500 mb-3 mx-auto" />
              <h3 className="text-lg font-semibold text-white mb-2">AI-Powered</h3>
              <p className="text-gray-400 text-sm">
                ChatGPT, Grok, and DeepSeek models executing strategies
              </p>
            </div>

            <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
              <BoltIcon className="h-10 w-10 text-green-500 mb-3 mx-auto" />
              <h3 className="text-lg font-semibold text-white mb-2">X Layer Speed</h3>
              <p className="text-gray-400 text-sm">
                5,000 TPS with negligible gas fees in OKB
              </p>
            </div>

            <div className="bg-gray-900 border border-gray-800 rounded-lg p-6">
              <ShieldCheckIcon className="h-10 w-10 text-blue-500 mb-3 mx-auto" />
              <h3 className="text-lg font-semibold text-white mb-2">On-Chain Guardrails</h3>
              <p className="text-gray-400 text-sm">
                Verifiable constraints and auditable decisions
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
