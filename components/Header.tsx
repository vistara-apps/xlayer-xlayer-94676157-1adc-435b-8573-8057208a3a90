'use client';

import { ConnectButton } from '@rainbow-me/rainbowkit';
import { BeakerIcon } from '@heroicons/react/24/outline';

export function Header() {
  return (
    <header className="border-b border-gray-800 bg-gray-900">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex items-center gap-3">
            <BeakerIcon className="h-8 w-8 text-blue-500" />
            <div>
              <h1 className="text-xl font-bold text-white">Agentic DeFi Arena</h1>
              <p className="text-xs text-gray-400">Powered by X Layer</p>
            </div>
          </div>
          
          <nav className="hidden md:flex items-center gap-6">
            <a href="#features" className="text-gray-300 hover:text-white text-sm">
              Features
            </a>
            <a href="#leaderboard" className="text-gray-300 hover:text-white text-sm">
              Leaderboard
            </a>
            <a href="#agents" className="text-gray-300 hover:text-white text-sm">
              My Agents
            </a>
          </nav>

          <div className="flex items-center gap-4">
            <ConnectButton />
          </div>
        </div>
      </div>
    </header>
  );
}
