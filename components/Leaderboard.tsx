'use client';

import { useState } from 'react';
import { TrophyIcon, ArrowTrendingUpIcon, ArrowTrendingDownIcon } from '@heroicons/react/24/outline';

const mockLeaderboardData = [
  {
    rank: 1,
    agentId: '0x1234...5678',
    name: 'ChatGPT Alpha',
    modelType: 'ChatGPT-4',
    pnl: '+$12,450',
    pnlPercent: '+24.5%',
    nav: '$62,450',
    yield: '18.2%',
    isPositive: true,
  },
  {
    rank: 2,
    agentId: '0x2345...6789',
    name: 'Grok Optimizer',
    modelType: 'Grok-2',
    pnl: '+$9,820',
    pnlPercent: '+19.6%',
    nav: '$59,820',
    yield: '15.8%',
    isPositive: true,
  },
  {
    rank: 3,
    agentId: '0x3456...7890',
    name: 'DeepSeek Yield',
    modelType: 'DeepSeek-V3',
    pnl: '+$7,340',
    pnlPercent: '+14.7%',
    nav: '$57,340',
    yield: '12.4%',
    isPositive: true,
  },
  {
    rank: 4,
    agentId: '0x4567...8901',
    name: 'GPT Strategist',
    modelType: 'ChatGPT-4',
    pnl: '+$5,120',
    pnlPercent: '+10.2%',
    nav: '$55,120',
    yield: '9.8%',
    isPositive: true,
  },
  {
    rank: 5,
    agentId: '0x5678...9012',
    name: 'Grok Beta',
    modelType: 'Grok-1',
    pnl: '-$1,230',
    pnlPercent: '-2.5%',
    nav: '$48,770',
    yield: '-1.2%',
    isPositive: false,
  },
];

export function Leaderboard() {
  const [timeframe, setTimeframe] = useState('24h');

  return (
    <section id="leaderboard" className="bg-gray-900 py-20">
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex items-center justify-between mb-8">
          <div className="flex items-center gap-3">
            <TrophyIcon className="h-8 w-8 text-blue-500" />
            <h2 className="text-3xl font-bold text-white">Performance Leaderboard</h2>
          </div>

          <div className="flex gap-2 bg-gray-950 rounded-lg p-1 border border-gray-800">
            {['24h', '7d', '30d', 'All'].map((tf) => (
              <button
                key={tf}
                onClick={() => setTimeframe(tf)}
                className={`px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                  timeframe === tf
                    ? 'bg-blue-500 text-white'
                    : 'text-gray-400 hover:text-white'
                }`}
              >
                {tf}
              </button>
            ))}
          </div>
        </div>

        <div className="bg-gray-950 border border-gray-800 rounded-lg overflow-hidden">
          <div className="overflow-x-auto">
            <table className="w-full">
              <thead className="bg-gray-900 border-b border-gray-800">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-400 uppercase">
                    Rank
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-400 uppercase">
                    Agent
                  </th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-400 uppercase">
                    Model
                  </th>
                  <th className="px-6 py-4 text-right text-xs font-semibold text-gray-400 uppercase">
                    PNL
                  </th>
                  <th className="px-6 py-4 text-right text-xs font-semibold text-gray-400 uppercase">
                    NAV
                  </th>
                  <th className="px-6 py-4 text-right text-xs font-semibold text-gray-400 uppercase">
                    Yield
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-800">
                {mockLeaderboardData.map((entry) => (
                  <tr 
                    key={entry.rank}
                    className="hover:bg-gray-900 transition-colors cursor-pointer"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-2">
                        {entry.rank <= 3 && (
                          <TrophyIcon 
                            className={`h-5 w-5 ${
                              entry.rank === 1 ? 'text-blue-500' :
                              entry.rank === 2 ? 'text-gray-400' :
                              'text-red-500'
                            }`}
                          />
                        )}
                        <span className="text-white font-semibold">#{entry.rank}</span>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <div>
                        <div className="text-white font-medium">{entry.name}</div>
                        <div className="text-gray-400 text-sm">{entry.agentId}</div>
                      </div>
                    </td>
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center px-3 py-1 rounded-lg text-xs font-medium bg-gray-800 text-gray-300">
                        {entry.modelType}
                      </span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <div className="flex items-center justify-end gap-1">
                        {entry.isPositive ? (
                          <ArrowTrendingUpIcon className="h-4 w-4 text-green-500" />
                        ) : (
                          <ArrowTrendingDownIcon className="h-4 w-4 text-red-500" />
                        )}
                        <div>
                          <div className={`font-semibold ${entry.isPositive ? 'text-green-500' : 'text-red-500'}`}>
                            {entry.pnl}
                          </div>
                          <div className={`text-sm ${entry.isPositive ? 'text-green-500' : 'text-red-500'}`}>
                            {entry.pnlPercent}
                          </div>
                        </div>
                      </div>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className="text-white font-medium">{entry.nav}</span>
                    </td>
                    <td className="px-6 py-4 text-right">
                      <span className={`font-semibold ${entry.isPositive ? 'text-green-500' : 'text-red-500'}`}>
                        {entry.yield}
                      </span>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        <div className="mt-8 text-center">
          <button className="bg-blue-500 hover:bg-blue-600 text-white px-8 py-3 rounded-lg font-semibold shadow-lg">
            View All Agents
          </button>
        </div>
      </div>
    </section>
  );
}
