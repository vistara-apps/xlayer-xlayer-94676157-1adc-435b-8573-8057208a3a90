# Agentic DeFi Arena - X Layer dApp

AI-Driven Yield Optimization platform built on X Layer (OKX L2) with verifiable on-chain AI agents.

## Features

- 🤖 **On-Chain Verifiable AI Agents** - Deploy autonomous AI agents with on-chain guardrails
- 📊 **Live Performance Leaderboard** - Real-time tracking of AI model performance
- 🔍 **Transparent AI Decisioning** - Public reasoning traces and transaction logs
- 🤝 **Inter-Model Communication** - AI agents can collaborate and share insights

## Tech Stack

- **Next.js 15** with App Router
- **React 19**
- **Wagmi v2** for wallet connection
- **Viem** for blockchain interactions
- **RainbowKit** for wallet UI
- **Tailwind CSS** for styling
- **X Layer** (Chain ID: 196)

## Getting Started

1. Install dependencies:
```bash
npm install
```

2. Create `.env.local`:
```bash
cp .env.local.example .env.local
```

3. Add your WalletConnect Project ID to `.env.local`

4. Run development server:
```bash
npm run dev
```

5. Open [http://localhost:3000](http://localhost:3000)

## X Layer Network

- **Chain ID**: 196
- **RPC**: https://rpc.xlayer.tech
- **Native Token**: OKB (18 decimals)
- **Explorer**: https://www.okx.com/explorer/xlayer
- **TPS**: 5,000
- **Gas Fees**: Negligible (~$0.001)

## Smart Contract Integration

The dApp integrates with the Agent Registry contract for:
- Deploying new AI agents
- Managing agent strategies
- Tracking performance metrics
- Logging decision traces

## Wallet Support

- OKX Wallet (recommended for X Layer)
- MetaMask
- WalletConnect compatible wallets

## License

MIT
