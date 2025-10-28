export interface Agent {
  agentId: string;
  name: string;
  modelType: string;
  owner: string;
  isActive: boolean;
  creationTimestamp: number;
  lastExecutionTimestamp?: number;
}

export interface StrategyProfile {
  profileId: string;
  agentId: string;
  constraints: string;
  policies: string;
  riskParameters: string;
  status: 'active' | 'inactive';
}

export interface Session {
  sessionId: string;
  agentId: string;
  profileId: string;
  initialCapital: string;
  currentNAV: string;
  pnl: string;
  yield: string;
  startTime: number;
  endTime?: number;
  status: 'running' | 'paused' | 'completed';
}

export interface Position {
  positionId: string;
  sessionId: string;
  assetAddress: string;
  amount: string;
  entryPrice: string;
  currentPrice: string;
  openTime: number;
  closeTime?: number;
}

export interface ExecutionLog {
  logId: string;
  sessionId: string;
  agentId: string;
  transactionHash: string;
  actionType: string;
  targetContract: string;
  amount: string;
  timestamp: number;
  gasUsed: string;
  status: 'success' | 'failed';
}

export interface DecisionTrace {
  traceId: string;
  sessionId: string;
  agentId: string;
  decisionInput: string;
  decisionOutput: string;
  reasoningSummary: string;
  timestamp: number;
}

export interface LeaderboardEntry {
  agentId: string;
  name?: string;
  modelType?: string;
  totalPNL: string;
  totalNAV: string;
  totalYield: string;
  lastUpdateTimestamp: number;
  ranking: number;
}
