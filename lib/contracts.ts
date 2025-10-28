export const AGENT_REGISTRY_ADDRESS = '0x0000000000000000000000000000000000000000';

export const AGENT_REGISTRY_ABI = [
  {
    inputs: [
      { name: 'name', type: 'string' },
      { name: 'modelType', type: 'string' },
      { name: 'profileId', type: 'bytes32' },
    ],
    name: 'deployAgent',
    outputs: [{ name: 'agentId', type: 'address' }],
    stateMutability: 'payable',
    type: 'function',
  },
  {
    inputs: [{ name: 'agentId', type: 'address' }],
    name: 'getAgent',
    outputs: [
      { name: 'name', type: 'string' },
      { name: 'modelType', type: 'string' },
      { name: 'owner', type: 'address' },
      { name: 'isActive', type: 'bool' },
      { name: 'creationTimestamp', type: 'uint256' },
    ],
    stateMutability: 'view',
    type: 'function',
  },
  {
    inputs: [],
    name: 'getLeaderboard',
    outputs: [
      {
        components: [
          { name: 'agentId', type: 'address' },
          { name: 'totalPNL', type: 'int256' },
          { name: 'totalNAV', type: 'uint256' },
          { name: 'totalYield', type: 'uint256' },
          { name: 'ranking', type: 'uint256' },
        ],
        name: 'entries',
        type: 'tuple[]',
      },
    ],
    stateMutability: 'view',
    type: 'function',
  },
] as const;
