// Mock equity curve data
export const equityData = [
  { date: 'Jan 1', equity: 100000, balance: 100000 },
  { date: 'Jan 5', equity: 101200, balance: 100800 },
  { date: 'Jan 10', equity: 99800, balance: 100200 },
  { date: 'Jan 15', equity: 102500, balance: 101800 },
  { date: 'Jan 20', equity: 104100, balance: 103200 },
  { date: 'Jan 25', equity: 103000, balance: 103000 },
  { date: 'Feb 1', equity: 105800, balance: 104500 },
  { date: 'Feb 5', equity: 107200, balance: 106000 },
  { date: 'Feb 10', equity: 106000, balance: 105800 },
  { date: 'Feb 15', equity: 109400, balance: 108000 },
  { date: 'Feb 20', equity: 111200, balance: 110000 },
  { date: 'Feb 25', equity: 110500, balance: 110500 },
  { date: 'Mar 1', equity: 113800, balance: 112000 },
  { date: 'Mar 5', equity: 115200, balance: 114000 },
  { date: 'Mar 10', equity: 114000, balance: 113800 },
  { date: 'Mar 15', equity: 117500, balance: 116000 },
  { date: 'Mar 20', equity: 119800, balance: 118000 },
]

// Monthly P&L
export const monthlyPnL = [
  { month: 'Jul', pnl: 2300, trades: 48 },
  { month: 'Aug', pnl: -800, trades: 52 },
  { month: 'Sep', pnl: 3400, trades: 61 },
  { month: 'Oct', pnl: 5100, trades: 44 },
  { month: 'Nov', pnl: 4200, trades: 58 },
  { month: 'Dec', pnl: 2800, trades: 39 },
  { month: 'Jan', pnl: 5800, trades: 67 },
  { month: 'Feb', pnl: 10500, trades: 71 },
  { month: 'Mar', pnl: 7800, trades: 53 },
]

// Win/Loss ratio
export const winLossData = [
  { name: 'Wins', value: 68, color: '#14b8a6' },
  { name: 'Losses', value: 32, color: '#ef4444' },
]

// Recent trades
export const recentTrades = [
  { id: 1, instrument: 'XAUUSD', type: 'BUY', lots: 0.5, openPrice: 2315.40, closePrice: 2328.75, pnl: 667.50, date: '2025-03-20', duration: '4h 23m', status: 'closed' },
  { id: 2, instrument: 'EURUSD', type: 'SELL', lots: 1.0, openPrice: 1.0845, closePrice: 1.0812, pnl: 330.00, date: '2025-03-20', duration: '2h 11m', status: 'closed' },
  { id: 3, instrument: 'NAS100', type: 'BUY', lots: 0.2, openPrice: 17450.0, closePrice: 17389.5, pnl: -120.00, date: '2025-03-19', duration: '1h 45m', status: 'closed' },
  { id: 4, instrument: 'GBPUSD', type: 'BUY', lots: 0.8, openPrice: 1.2734, closePrice: 1.2798, pnl: 512.00, date: '2025-03-19', duration: '6h 02m', status: 'closed' },
  { id: 5, instrument: 'BTCUSD', type: 'SELL', lots: 0.1, openPrice: 68420.0, closePrice: 67850.0, pnl: 570.00, date: '2025-03-18', duration: '3h 15m', status: 'closed' },
  { id: 6, instrument: 'US30', type: 'BUY', lots: 0.3, openPrice: 39240.0, closePrice: 39180.0, pnl: -180.00, date: '2025-03-18', duration: '55m', status: 'closed' },
  { id: 7, instrument: 'USDJPY', type: 'SELL', lots: 1.2, openPrice: 149.85, closePrice: 149.32, pnl: 424.00, date: '2025-03-17', duration: '5h 33m', status: 'closed' },
  { id: 8, instrument: 'XAGUSD', type: 'BUY', lots: 1.0, openPrice: 27.45, closePrice: 27.82, pnl: 185.00, date: '2025-03-17', duration: '2h 48m', status: 'closed' },
]

// Active challenges
export const activeChallenges = [
  {
    id: 'chl_001',
    accountSize: 100000,
    phase: 1,
    status: 'active',
    startDate: '2025-03-01',
    endDate: '2025-03-31',
    profitTarget: 8,
    currentProfit: 5.42,
    maxDailyDD: 5,
    currentDailyDD: 1.2,
    maxTotalDD: 10,
    currentTotalDD: 3.8,
    minDays: 4,
    daysTraded: 12,
    balance: 105420,
    equity: 105750,
    platform: 'MT5',
    login: 'TF-8821453',
  }
]

// Passed accounts
export const passedAccounts = [
  {
    id: 'acc_001',
    accountSize: 50000,
    status: 'funded',
    startDate: '2025-01-10',
    passDate: '2025-02-02',
    totalProfit: 8245,
    profitSplit: 90,
    withdrawals: 7420,
    platform: 'MT5',
    login: 'TF-9934211',
  },
  {
    id: 'acc_002',
    accountSize: 25000,
    status: 'passed',
    phase: 'phase2',
    startDate: '2025-02-15',
    currentProfit: 4.1,
    platform: 'MT4',
    login: 'TF-7721089',
  }
]

// Stats
export const accountStats = {
  totalBalance: 105420,
  equity: 105750,
  dailyDrawdown: -1.2,
  totalPnL: 5420,
  winRate: 68,
  totalTrades: 247,
  bestTrade: 1245,
  avgRR: 1.8,
  profitFactor: 2.3,
  sharpeRatio: 1.7,
}

// Billing history
export const billingHistory = [
  { id: 'inv_001', date: '2025-03-01', description: '$100K Challenge - Phase 1', amount: 499, status: 'paid', invoice: '#TF-20250301' },
  { id: 'inv_002', date: '2025-01-10', description: '$50K Challenge - Phase 1', amount: 299, status: 'paid', invoice: '#TF-20250110' },
  { id: 'inv_003', date: '2024-12-05', description: '$25K Challenge - Phase 1', amount: 199, status: 'paid', invoice: '#TF-20241205' },
  { id: 'inv_004', date: '2025-02-28', description: 'Payout - $50K Account', amount: -4200, status: 'paid', invoice: '#PO-20250228' },
  { id: 'inv_005', date: '2025-03-15', description: 'Payout - $50K Account', amount: -3220, status: 'paid', invoice: '#PO-20250315' },
]

// Instrument performance
export const instrumentPerformance = [
  { instrument: 'XAUUSD', trades: 62, winRate: 74, pnl: 4820, avgPnl: 77.7 },
  { instrument: 'EURUSD', trades: 48, winRate: 65, pnl: 2340, avgPnl: 48.8 },
  { instrument: 'NAS100', trades: 38, winRate: 63, pnl: 1980, avgPnl: 52.1 },
  { instrument: 'BTCUSD', trades: 29, winRate: 72, pnl: 3100, avgPnl: 106.9 },
  { instrument: 'GBPUSD', trades: 41, winRate: 61, pnl: 1620, avgPnl: 39.5 },
  { instrument: 'US30', trades: 29, winRate: 59, pnl: 980, avgPnl: 33.8 },
]
