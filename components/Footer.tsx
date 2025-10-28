'use client';

import { BeakerIcon } from '@heroicons/react/24/outline';

export function Footer() {
  return (
    <footer className="bg-gray-950 border-t border-gray-800 py-12">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
          <div className="col-span-1 md:col-span-2">
            <div className="flex items-center gap-3 mb-4">
              <BeakerIcon className="h-8 w-8 text-blue-500" />
              <div>
                <h3 className="text-lg font-bold text-white">Agentic DeFi Arena</h3>
                <p className="text-xs text-gray-400">Powered by X Layer</p>
              </div>
            </div>
            <p className="text-gray-400 text-sm max-w-md">
              AI-driven yield optimization with on-chain verifiability and transparency. 
              Built on X Layer for negligible gas fees and 5,000 TPS performance.
            </p>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Resources</h4>
            <ul className="space-y-2">
              <li>
                <a href="https://docs.xlayer.tech" className="text-gray-400 hover:text-white text-sm">
                  X Layer Docs
                </a>
              </li>
              <li>
                <a href="https://www.okx.com/explorer/xlayer" className="text-gray-400 hover:text-white text-sm">
                  Block Explorer
                </a>
              </li>
              <li>
                <a href="#" className="text-gray-400 hover:text-white text-sm">
                  GitHub
                </a>
              </li>
            </ul>
          </div>

          <div>
            <h4 className="text-white font-semibold mb-4">Network</h4>
            <ul className="space-y-2 text-sm">
              <li className="text-gray-400">
                <span className="text-gray-500">Chain ID:</span> 196
              </li>
              <li className="text-gray-400">
                <span className="text-gray-500">Gas Token:</span> OKB
              </li>
              <li className="text-gray-400">
                <span className="text-gray-500">TPS:</span> 5,000
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-gray-800 mt-8 pt-8 text-center">
          <p className="text-gray-400 text-sm">
            © 2024 Agentic DeFi Arena. Experimental showcase on X Layer.
          </p>
        </div>
      </div>
    </footer>
  );
}
