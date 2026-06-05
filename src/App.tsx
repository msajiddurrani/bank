/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useState, useEffect, useCallback } from 'react';
import { 
  Bell, 
  Search, 
  ArrowUpRight, 
  Plus, 
  CreditCard as CardIcon, 
  LogOut, 
  Settings, 
  Home, 
  PieChart, 
  ShoppingBag,
  Coffee,
  Globe,
  Zap,
  TrendingUp,
  ChevronRight,
  ShieldCheck,
  Smartphone,
  Wallet,
  Target,
  BarChart3,
  X,
  User as UserIcon,
  RefreshCw,
  Calendar,
  Repeat,
  CheckCircle2,
  PauseCircle,
  Sun,
  Moon,
  Diamond,
  Fingerprint,
  ArrowLeftRight,
  Download,
  Printer,
  History
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  AreaChart, 
  Area, 
  XAxis, 
  YAxis, 
  CartesianGrid, 
  Tooltip, 
  ResponsiveContainer,
  BarChart,
  Bar
} from 'recharts';
import { Transaction, User, CreditCard, Investment, SavingsGoal, MonthlyStat, ExchangeRate, RecurringPayment } from './types.ts';
import { LuminaLogo } from './components/LuminaLogo';

// Mock Data
const MOCK_USER: User = {
  name: "Alex Sterling",
  avatarUrl: "https://images.unsplash.com/photo-1535713875002-d1d0cf377fde?w=100&h=100&fit=crop",
  balance: 14285.42,
  currency: "USD"
};

const MOCK_CARDS: CreditCard[] = [
  {
    id: "card-1",
    cardNumber: "4532 8291 0012 5534",
    expiryDate: "09/27",
    cardHolder: "ALEX STERLING",
    cardType: 'visa',
    color: "indigo"
  },
  {
    id: "card-2",
    cardNumber: "5422 1190 2234 1109",
    expiryDate: "12/28",
    cardHolder: "ALEX STERLING",
    cardType: 'mastercard',
    color: "slate"
  }
];

const MOCK_TRANSACTIONS: Transaction[] = [
  { id: "t1", title: "Apple Store", category: "Technology", amount: 129.00, date: "2026-04-28", type: 'outgoing', iconName: "shopping-bag" },
  { id: "t2", title: "Starbucks Coffee", category: "Food & Drink", amount: 12.50, date: "2026-04-28", type: 'outgoing', iconName: "coffee" },
  { id: "t3", title: "Salary Deposit", category: "Income", amount: 4500.00, date: "2026-04-25", type: 'incoming', iconName: "trending-up" },
  { id: "t4", title: "Netflix Subscription", category: "Entertainment", amount: 15.99, date: "2026-04-24", type: 'outgoing', iconName: "zap" },
  { id: "t5", title: "Global Travel Agency", category: "Travel", amount: 850.00, date: "2026-04-22", type: 'outgoing', iconName: "globe" }
];

const MOCK_INVESTMENTS: Investment[] = [
  { id: "i1", name: "Bitcoin", symbol: "BTC", amount: 42500, change: 2.4, trend: 'up' },
  { id: "i2", name: "Tesla Inc.", symbol: "TSLA", amount: 185.30, change: -1.2, trend: 'down' },
  { id: "i3", name: "Ethereum", symbol: "ETH", amount: 2450, change: 5.1, trend: 'up' }
];

const MOCK_GOALS: SavingsGoal[] = [
  { id: "g1", title: "Dream Car", targetAmount: 50000, currentAmount: 12500, icon: "car", color: "blue" },
  { id: "g2", title: "Tech Setup", targetAmount: 5000, currentAmount: 4800, icon: "monitor", color: "indigo" }
];

const MOCK_STATS: MonthlyStat[] = [
  { name: 'Jan', income: 4000, expense: 2400, prevIncome: 3800 },
  { name: 'Feb', income: 3000, expense: 1398, prevIncome: 4200 },
  { name: 'Mar', income: 2000, expense: 9800, prevIncome: 2100 },
  { name: 'Apr', income: 2780, expense: 3908, prevIncome: 2500 },
  { name: 'May', income: 1890, expense: 4800, prevIncome: 3200 },
  { name: 'Jun', income: 2390, expense: 3800, prevIncome: 1900 },
];

const MOCK_EXCHANGE_RATES: ExchangeRate[] = [
  { 
    code: 'EUR', name: 'Euro', rate: 0.92,
    history: [
      { date: '04-24', rate: 0.91 }, { date: '04-25', rate: 0.915 }, { date: '04-26', rate: 0.918 },
      { date: '04-27', rate: 0.922 }, { date: '04-28', rate: 0.925 }, { date: '04-29', rate: 0.921 }, { date: '04-30', rate: 0.92 }
    ]
  },
  { 
    code: 'GBP', name: 'British Pound', rate: 0.79,
    history: [
      { date: '04-24', rate: 0.78 }, { date: '04-25', rate: 0.782 }, { date: '04-26', rate: 0.785 },
      { date: '04-27', rate: 0.788 }, { date: '04-28', rate: 0.792 }, { date: '04-29', rate: 0.795 }, { date: '04-30', rate: 0.79 }
    ]
  },
  { 
    code: 'JPY', name: 'Japanese Yen', rate: 151.42,
    history: [
      { date: '04-24', rate: 150.1 }, { date: '04-25', rate: 150.5 }, { date: '04-26', rate: 150.8 },
      { date: '04-27', rate: 151.2 }, { date: '04-28', rate: 151.5 }, { date: '04-29', rate: 151.8 }, { date: '04-30', rate: 151.42 }
    ]
  },
  { 
    code: 'CAD', name: 'Canadian Dollar', rate: 1.35,
    history: [
      { date: '04-24', rate: 1.34 }, { date: '04-25', rate: 1.342 }, { date: '04-26', rate: 1.345 },
      { date: '04-27', rate: 1.348 }, { date: '04-28', rate: 1.352 }, { date: '04-29', rate: 1.355 }, { date: '04-30', rate: 1.35 }
    ]
  },
  { 
    code: 'AUD', name: 'Australian Dollar', rate: 1.52,
    history: [
      { date: '04-24', rate: 1.50 }, { date: '04-25', rate: 1.505 }, { date: '04-26', rate: 1.508 },
      { date: '04-27', rate: 1.512 }, { date: '04-28', rate: 1.515 }, { date: '04-29', rate: 1.518 }, { date: '04-30', rate: 1.52 }
    ]
  },
  { 
    code: 'PKR', name: 'Pakistani Rupee', rate: 278.50,
    history: [
      { date: '04-24', rate: 277.10 }, { date: '04-25', rate: 277.50 }, { date: '04-26', rate: 277.80 },
      { date: '04-27', rate: 278.20 }, { date: '04-28', rate: 278.50 }, { date: '04-29', rate: 278.80 }, { date: '04-30', rate: 278.50 }
    ]
  },
];

const MOCK_RECURRING: RecurringPayment[] = [
  { id: 'rp1', title: 'Adobe Creative Cloud', amount: 52.99, frequency: 'monthly', nextDate: '2026-05-12', category: 'Software', status: 'active', iconName: 'zap' },
  { id: 'rp2', title: 'Rent Payment', amount: 2100.00, frequency: 'monthly', nextDate: '2026-05-01', category: 'Housing', status: 'active', iconName: 'home' },
  { id: 'rp3', title: 'Spotify Premium', amount: 9.99, frequency: 'monthly', nextDate: '2026-05-18', category: 'Music', status: 'active', iconName: 'zap' },
  { id: 'rp4', title: 'Gym Membership', amount: 45.00, frequency: 'monthly', nextDate: '2026-05-05', category: 'Health', status: 'paused', iconName: 'zap' }
];

const FLAG_MAP: Record<string, string> = {
  'EUR': 'EU',
  'GBP': 'UK',
  'JPY': 'JP',
  'CAD': 'CA',
  'AUD': 'AU',
  'PKR': 'PK',
  'CHF': 'CH',
  'CNY': 'CN',
  'HKD': 'HK',
  'NZD': 'NZ',
  'SEK': 'SE',
  'SGD': 'SG'
};

const NAME_MAP: Record<string, string> = {
  'EUR': 'Euro',
  'GBP': 'British Pound',
  'JPY': 'Japanese Yen',
  'CAD': 'Canadian Dollar',
  'AUD': 'Australian Dollar',
  'PKR': 'Pakistani Rupee',
  'CHF': 'Swiss Franc',
  'CNY': 'Chinese Yuan',
  'HKD': 'Hong Kong Dollar',
  'NZD': 'New Zealand Dollar',
  'SEK': 'Swedish Krona',
  'SGD': 'Singapore Dollar'
};

// --- Memoized Sub-components for Performance ---

const NavItem = React.memo(({ active, onClick, children, isDarkMode }: { active: boolean, onClick: () => void, children: React.ReactNode, isDarkMode: boolean }) => (
  <button 
    onClick={onClick} 
    className={`relative transition-all duration-300 px-4.5 py-2 rounded-xl cursor-pointer text-sm font-semibold focus:outline-none ${
      active 
        ? (isDarkMode ? 'text-white font-bold' : 'text-indigo-600 font-bold') 
        : (isDarkMode ? 'text-slate-400 hover:text-white' : 'text-slate-600 hover:text-slate-950')
    }`}
  >
    {active && (
      <motion.div 
        layoutId="activeTabIndicator"
        className={`absolute inset-0 rounded-xl z-0 border ${
          isDarkMode 
            ? 'bg-white/[0.06] border-white/10 backdrop-blur-md shadow-[inset_0_1.5px_1px_rgba(255,255,255,0.08),0_4px_12px_rgba(0,0,0,0.25)]' 
            : 'bg-white/70 border-white/60 backdrop-blur-md shadow-[inset_0_1.5px_1px_rgba(255,255,255,0.9),0_4px_12px_rgba(79,70,229,0.06)]'
        }`}
        transition={{ type: "spring", stiffness: 385, damping: 28 }}
      />
    )}
    <span className="relative z-10">{children}</span>
  </button>
));

const AssetSymbolBadge = React.memo(({ symbol, isDarkMode }: { symbol: string, name: string, isDarkMode: boolean }) => {
  const symbolUpper = symbol.toUpperCase();
  
  if (symbolUpper === 'BTC') {
    return (
      <div className="w-10 h-10 rounded-xl bg-[#F7931A]/10 border border-[#F7931A]/20 flex items-center justify-center relative shadow-[0_4px_12px_rgba(247,147,26,0.08)] select-none shrink-0">
        <svg className="w-5.5 h-5.5 text-[#F7931A]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2C6.48 2 2 6.48 2 12s4.48 10 10 10 10-4.48 10-10S17.52 2 12 2zm3.18 10.95c-.15.75-.59 1.34-1.29 1.7-.63.32-1.39.46-2.22.46h-2.18v2.18h-1.31v-2.18H7.01v-1.12h1.16c.15 0 .28-.1.31-.25V9.45c0-.15-.1-.28-.25-.31H7.01V8.02h2.18V5.84h1.31v2.18h2.09c.75 0 1.41.13 1.95.39.54.26.94.66 1.22 1.21.28.54.39 1.15.33 1.83-.06.75-.41 1.37-1.02 1.84.41.29.68.73.81 1.25s.12 1.13.01 1.77zM10.82 9.21v1.94h1.11c.42 0 .73-.1.93-.29.2-.19.31-.48.33-.86.02-.38-.07-.64-.26-.79s-.51-.23-.9-.23h-1.21zm0 3.32v2.24h1.34c.48 0 .82-.11 1.02-.32s.29-.53.27-.96c-.02-.43-.16-.72-.41-.88s-.61-.24-1.08-.24h-1.14z"/>
        </svg>
      </div>
    );
  }

  if (symbolUpper === 'ETH') {
    return (
      <div className="w-10 h-10 rounded-xl bg-[#627EEA]/10 border border-[#627EEA]/20 flex items-center justify-center relative shadow-[0_4px_12px_rgba(98,126,234,0.08)] select-none shrink-0">
        <svg className="w-5.5 h-5.5 text-[#8292e4]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M12 2L4.5 14L12 18.5L19.5 14L12 2ZM12 4.1L17.7 13L12 15.3L6.3 13L12 4.1ZM12 19L4.5 15.2L12 22L19.5 15.2L12 19ZM12 20.3L6.3 16.5L12 18L17.7 16.5L12 20.3Z"/>
        </svg>
      </div>
    );
  }

  if (symbolUpper === 'TSLA') {
    return (
      <div className="w-10 h-10 rounded-xl bg-[#E82127]/10 border border-[#E82127]/20 flex items-center justify-center relative shadow-[0_4px_12px_rgba(232,33,39,0.08)] select-none shrink-0">
        <svg className="w-5 h-5 text-[#E82127]" viewBox="0 0 24 24" fill="currentColor">
          <path d="M22.11 3.5c-.14-.04-4.82-.4-8.73.54-1-.1-1.74-.1-2.76 0-3.9-.94-8.6-.58-8.73-.54l-.14.04V4c0 1.95 2.15 5.51 3.19 7-.04.41-.12.78-.12 1.2 0 3.32 2.65 6 5.92 6v-1.1c-2.48 0-4.32-2.1-4.32-4.9 0-.4.04-.8.13-1.2 1.63 1.1 3.86 1.7 5.86 1.7s4.23-.6 5.86-1.7c.09.4.13.8.13 1.2 0 2.8-1.84 4.9-4.32 4.9v1.1c3.27 0 5.92-2.68 5.92-6 0-.42-.08-.79-.12-1.2 1.04-1.49 3.19-5.05 3.19-7V3.53l-.14-.03zM12 2c5.52 0 10 4.48 10 10s-4.48 10-10 10S2 17.52 2 12 6.48 2 12 2zm0 1.25c2.3 0 4.6.45 6 .9-.75.25-1.55.35-2.25.35s-1.5-.1-2.25-.35c-1-.2-2.5-.2-3.5 0-.75.25-1.55.35-2.25.35s-1.5-.1-2.25-.35c1.4-.45 3.7-.9 6-.9z"/>
        </svg>
      </div>
    );
  }

  return (
    <div className={`w-10 h-10 rounded-xl flex items-center justify-center font-bold text-xs font-display relative select-none shrink-0 ${
      isDarkMode 
        ? 'bg-indigo-500/10 border border-indigo-400/20 text-indigo-400' 
        : 'bg-indigo-50/50 border border-indigo-500/15 text-indigo-600'
    }`}>
      {symbolUpper.slice(0, 3)}
    </div>
  );
});
AssetSymbolBadge.displayName = "AssetSymbolBadge";

const TransactionItem = React.memo(({ 
  tx, 
  isDarkMode, 
  getIcon, 
  formatCurrency, 
  handleRecategorize, 
  CATEGORIES 
}: { 
  tx: Transaction, 
  isDarkMode: boolean, 
  getIcon: (name: string) => React.ReactNode,
  formatCurrency?: (amount: number) => string,
  handleRecategorize?: (txId: string, category: string) => void,
  CATEGORIES?: string[]
}) => (
  <div className={`flex items-center justify-between group cursor-pointer p-4 rounded-2xl transition-all border ${isDarkMode ? 'hover:bg-white/5 border-transparent' : 'hover:bg-black/5 border-transparent hover:border-black/5 shadow-sm'}`}>
    <div className="flex items-center gap-4">
      <div className={`w-12 h-12 rounded-2xl flex items-center justify-center shadow-inner transition-transform group-hover:scale-110 ${isDarkMode ? 'bg-white/5 text-indigo-400' : 'bg-black/5 text-indigo-600'}`}>{getIcon(tx.iconName)}</div>
      <div>
        <p className={`text-sm font-bold ${isDarkMode ? 'text-white' : 'text-slate-950 font-bold'}`}>{tx.title}</p>
        <div className="flex items-center gap-2 mt-1">
          {handleRecategorize && CATEGORIES ? (
            <select 
              value={tx.category}
              onClick={(e) => e.stopPropagation()}
              onChange={(e) => handleRecategorize(tx.id, e.target.value)}
              className={`bg-transparent text-[10px] border rounded-md px-1 py-0.5 focus:outline-none focus:ring-1 focus:ring-indigo-500/50 transition-colors cursor-pointer font-bold ${isDarkMode ? 'text-slate-400 border-white/10' : 'text-slate-600 border-black/10'}`}
            >
              {CATEGORIES.map(cat => (
                <option key={cat} value={cat} className={isDarkMode ? 'bg-slate-900 text-white' : 'bg-white text-slate-900'}>{cat}</option>
              ))}
            </select>
          ) : (
            <p className="text-[10px] text-slate-500 font-bold uppercase tracking-widest">{tx.category}</p>
          )}
          <span className="text-[10px] text-slate-500">• {tx.date}</span>
        </div>
      </div>
    </div>
    <div className="text-right">
      <p className={`text-sm font-bold font-mono ${tx.type === 'incoming' ? 'text-emerald-400' : (isDarkMode ? 'text-white' : 'text-slate-950')}`}>
        {tx.type === 'incoming' ? '+' : '-'}{formatCurrency ? formatCurrency(tx.amount) : tx.amount}
      </p>
      <p className="text-[9px] text-slate-500 uppercase font-bold tracking-widest mt-1">Completed</p>
    </div>
  </div>
));

const HiddenTooltip = () => null;

const CustomTooltip = ({ active, payload, label, isDarkMode }: any) => {
  if (active && payload && payload.length) {
    return (
      <div className={`glass p-3 border rounded-xl shadow-xl ${isDarkMode ? 'border-white/10 bg-slate-900/90' : 'border-black/10 bg-white/90'}`}>
        <p className="text-[10px] font-bold uppercase tracking-widest mb-1 text-slate-500">{label}</p>
        {payload.map((entry: any, index: number) => (
          <p key={index} className="text-xs font-mono font-bold" style={{ color: entry.color || entry.fill }}>
            {entry.name}: {typeof entry.value === 'number' ? entry.value.toLocaleString() : entry.value}
          </p>
        ))}
      </div>
    );
  }
  return null;
};

const MarketRateCard = React.memo(({ rate, isDarkMode }: { rate: ExchangeRate, isDarkMode: boolean }) => {
  const trendUp = rate.rate >= (rate.history?.[0]?.rate ?? rate.rate);
  const percentChange = rate.history ? ((rate.rate - rate.history[0].rate) / rate.history[0].rate * 100) : 0;
  
  return (
    <div className={`glass rounded-3xl p-6 border flex flex-col gap-5 hover:bg-white/5 transition-all group ${isDarkMode ? 'border-white/5 shaded-border' : 'border-black/5 shadow-md'}`}>
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-4">
          <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400">
            <Globe className="w-6 h-6 transition-transform group-hover:rotate-12" />
          </div>
          <div>
            <p className={`font-bold ${isDarkMode ? 'text-white' : 'text-slate-950 font-bold'}`}>{rate.code}</p>
            <p className="text-[10px] text-slate-500 uppercase tracking-widest font-bold">{rate.name}</p>
          </div>
        </div>
        <div className="text-right">
          <p className={`font-mono font-bold text-lg ${isDarkMode ? 'text-white' : 'text-slate-950'}`}>{rate.rate.toFixed(4)}</p>
          <p className={`text-[10px] font-bold ${trendUp ? 'text-emerald-400' : 'text-rose-400'} flex items-center gap-1 justify-end uppercase`}>
            {trendUp ? '▲' : '▼'} {Math.abs(percentChange).toFixed(2)}%
          </p>
        </div>
      </div>
      
      <div className="h-16 w-full opacity-40 group-hover:opacity-100 transition-all duration-500">
        <ResponsiveContainer width="100%" height="100%">
          <AreaChart data={rate.history || []}>
            <defs>
              <linearGradient id={`grad-${rate.code}`} x1="0" y1="0" x2="0" y2="1">
                <stop offset="5%" stopColor={trendUp ? '#10b981' : '#f43f5e'} stopOpacity={0.3}/>
                <stop offset="95%" stopColor={trendUp ? '#10b981' : '#f43f5e'} stopOpacity={0}/>
              </linearGradient>
            </defs>
            <Area 
              type="monotone" 
              dataKey="rate" 
              stroke={trendUp ? '#10b981' : '#f43f5e'} 
              fill={`url(#grad-${rate.code})`}
              fillOpacity={1} 
              strokeWidth={2}
              isAnimationActive={false}
            />
            <Tooltip 
              content={<HiddenTooltip />}
              cursor={{ stroke: trendUp ? '#10b981' : '#f43f5e', strokeWidth: 1, strokeDasharray: '3 3' }}
            />
          </AreaChart>
        </ResponsiveContainer>
      </div>
      
      <div className="flex justify-between items-center text-[9px] font-bold text-slate-500 uppercase tracking-widest opacity-0 group-hover:opacity-100 transition-opacity">
        <span>7 Days Ago</span>
        <span>Today</span>
      </div>
    </div>
  );
});

const MarketTabContent = React.memo(({ 
  isDarkMode, 
  ratesLoading, 
  exchangeRates, 
  fetchRates, 
  convertAmount, 
  setConvertAmount, 
  fromCurrency, 
  setFromCurrency, 
  toCurrency, 
  setToCurrency 
}: {
  isDarkMode: boolean,
  ratesLoading: boolean,
  exchangeRates: ExchangeRate[],
  fetchRates: () => void,
  convertAmount: string,
  setConvertAmount: (val: string) => void,
  fromCurrency: string,
  setFromCurrency: (val: string) => void,
  toCurrency: string,
  setToCurrency: (val: string) => void
}) => (
  <motion.div key="market" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="space-y-8">
    <div className="flex justify-between items-center">
      <h2 className={`text-3xl font-bold font-display ${isDarkMode ? 'text-white' : 'text-slate-950'}`}>Market Rates</h2>
      <div className="flex items-center gap-4">
        <div className="flex items-center gap-2 text-xs font-bold text-slate-500 bg-white/5 px-4 py-2 rounded-xl">
           <div className="w-2 h-2 bg-emerald-500 rounded-full animate-pulse" />
           LIVE UPDATES
        </div>
        <button 
          onClick={fetchRates}
          disabled={ratesLoading}
          className="p-2 bg-white/5 rounded-xl text-slate-400 hover:text-white transition-all cursor-pointer disabled:opacity-50"
        >
          <RefreshCw className={`w-4 h-4 ${ratesLoading ? 'animate-spin' : ''}`} />
        </button>
      </div>
    </div>

    <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
      {/* Converter Card */}
      <div className={`lg:col-span-1 glass rounded-[2.5rem] p-8 border h-fit space-y-8 ${isDarkMode ? 'border-white/10' : 'border-black/10'}`}>
        <div className="flex items-center gap-3 mb-2">
          <div className="w-10 h-10 rounded-xl bg-indigo-500/10 flex items-center justify-center text-indigo-400">
            <RefreshCw className="w-5 h-5" />
          </div>
          <h3 className={`font-bold ${isDarkMode ? 'text-white' : 'text-slate-950 font-bold'}`}>Converter</h3>
        </div>

        <div className="space-y-6">
          <div>
            <label className="text-[10px] uppercase font-bold text-slate-500 block mb-3 tracking-widest">Amount</label>
            <div className="relative">
              <input 
                type="number" 
                value={convertAmount}
                onChange={(e) => setConvertAmount(e.target.value)}
                className={`w-full border rounded-2xl py-4 px-6 text-xl font-bold focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all font-mono ${isDarkMode ? 'bg-slate-900 border-white/20 text-white shadow-[inset_0_2px_4px_rgba(0,0,0,0.3)]' : 'bg-black/5 border-black/10 text-slate-950'}`}
              />
              <span className="absolute right-6 top-1/2 -translate-y-1/2 text-slate-500 font-bold">{fromCurrency}</span>
            </div>
          </div>

          <div className="flex items-center justify-center -my-3 relative z-10">
            <button 
              onClick={() => {
                const temp = fromCurrency;
                setFromCurrency(toCurrency);
                setToCurrency(temp);
              }}
              className="p-3 bg-indigo-600 rounded-xl text-white shadow-lg shadow-indigo-600/20 hover:scale-110 transition-transform cursor-pointer border border-white/20"
            >
              <RefreshCw className="w-4 h-4" />
            </button>
          </div>

          <div>
            <label className="text-[10px] uppercase font-bold text-slate-500 block mb-3 tracking-widest">To Currency</label>
            <select 
              value={toCurrency}
              onChange={(e) => setToCurrency(e.target.value)}
              className={`w-full border rounded-2xl py-4 px-6 text-lg font-bold focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all appearance-none cursor-pointer ${isDarkMode ? 'bg-slate-900 border-white/20 text-white shadow-[inset_0_2px_4px_rgba(0,0,0,0.3)]' : 'bg-black/5 border-black/10 text-slate-950'}`}
            >
              <option value="USD">USD - US Dollar</option>
              {exchangeRates.map(rate => (
                <option key={rate.code} value={rate.code}>{rate.code} - {rate.name}</option>
              ))}
            </select>
          </div>

          <div className={`pt-6 border-t ${isDarkMode ? 'border-white/5' : 'border-black/5'}`}>
            <p className="text-[10px] uppercase font-bold text-slate-500 tracking-widest mb-1">Result</p>
            <div className={`text-3xl font-bold font-mono tracking-tight ${isDarkMode ? 'text-white' : 'text-slate-950'}`}>
              {(() => {
                const amount = parseFloat(convertAmount) || 0;
                const rateData = exchangeRates.find(r => r.code === toCurrency);
                const result = rateData ? amount * rateData.rate : amount;
                return result.toLocaleString(undefined, { minimumFractionDigits: 2, maximumFractionDigits: 2 });
              })()}
              <span className="text-lg opacity-40 ml-2">{toCurrency}</span>
            </div>
            <p className="text-[10px] text-slate-500 mt-2 font-medium">1 {fromCurrency} = {exchangeRates.find(r => r.code === toCurrency)?.rate || '1.00'} {toCurrency}</p>
          </div>
        </div>
      </div>

      {/* Rates List */}
      <div className="lg:col-span-2 space-y-4">
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
          {ratesLoading ? (
             <div className="col-span-full py-20 flex flex-col items-center justify-center text-slate-500 gap-4">
               <div className="w-8 h-8 border-2 border-indigo-500 border-t-transparent rounded-full animate-spin" />
               <p className="text-[10px] font-bold uppercase tracking-widest">Synchronizing Market Data...</p>
             </div>
          ) : exchangeRates.map(rate => (
            <MarketRateCard key={rate.code} rate={rate} isDarkMode={isDarkMode} />
          ))}
        </div>
        
        {/* Market info box */}
        <div className="glass rounded-[2rem] p-8 border border-white/5 bg-indigo-600/5 relative overflow-hidden">
          <div className="relative z-10">
            <h4 className={`font-bold mb-2 ${isDarkMode ? 'text-white' : 'text-slate-950'}`}>Global Trading Insights</h4>
            <p className="text-xs text-slate-400 leading-relaxed max-w-lg">The currency markets are currently experiencing moderate volatility following the latest economic reports. USD remains strong against most major pairs.</p>
            <button className="mt-6 text-[10px] font-bold text-indigo-400 hover:text-indigo-300 transition-colors uppercase tracking-widest flex items-center gap-2">
              Read Analytics Report <ChevronRight className="w-3 h-3" />
            </button>
          </div>
          <Globe className="absolute -right-8 -bottom-8 w-48 h-48 text-indigo-500/10 -rotate-12" />
        </div>
      </div>
    </div>
  </motion.div>
));

const DashboardTabContent = React.memo(({ 
  isDarkMode, 
  formatCurrency, 
  setShowTransferModal, 
  setShowHistoryModal, 
  isCardFlipped, 
  setIsCardFlipped, 
  transactions, 
  getIcon,
  handleAction,
  setSelectedReceiptTx,
  setShowReceiptModal
}: {
  isDarkMode: boolean,
  formatCurrency: (amount: number) => string,
  setShowTransferModal: (show: boolean) => void,
  setShowHistoryModal: (show: boolean) => void,
  isCardFlipped: boolean,
  setIsCardFlipped: (flipped: boolean) => void,
  transactions: Transaction[],
  getIcon: (name: string) => React.ReactNode,
  handleAction: (msg: string) => void,
  setSelectedReceiptTx: (tx: Transaction) => void,
  setShowReceiptModal: (show: boolean) => void
}) => (
  <motion.div key="home" initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} exit={{ opacity: 0, y: -10 }} className="grid grid-cols-1 md:grid-cols-12 gap-8">
    <div className="md:col-span-8 flex flex-col gap-8">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-6">
        <div>
          <h2 className={`text-sm font-semibold uppercase tracking-widest mb-2 font-display ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}>Current Balance</h2>
          <h1 className={`text-4xl sm:text-5xl lg:text-6xl font-bold tracking-tight font-display ${isDarkMode ? 'text-white' : 'text-slate-950 font-bold'}`}>
            {formatCurrency(MOCK_USER.balance).split('.')[0]}<span className="opacity-20 text-xl sm:text-2xl lg:text-3xl">.{formatCurrency(MOCK_USER.balance).split('.')[1]}</span>
          </h1>
        </div>
        <div className="flex gap-4">
          <button onClick={() => setShowTransferModal(true)} className="px-6 py-3 bg-indigo-600 hover:bg-indigo-500 text-white rounded-2xl font-bold flex items-center gap-2 transition-all shadow-lg shadow-indigo-600/20 cursor-pointer">
            <ArrowUpRight className="w-5 h-5" /> Transfer
          </button>
          <button onClick={() => handleAction('Deposit system is undergoing maintenance.')} className="px-6 py-3 bg-white text-slate-950 rounded-2xl font-bold flex items-center gap-2 hover:bg-slate-100 transition-all shadow-lg cursor-pointer">
            <Plus className="w-5 h-5" /> Deposit
          </button>
        </div>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
        {MOCK_INVESTMENTS.length > 0 ? MOCK_INVESTMENTS.map(inv => (
          <div key={inv.id} className={`glass p-5 rounded-3xl group hover:bg-white/10 transition-all border shaded-border ${isDarkMode ? 'border-white/5' : 'border-black/10 shadow-lg'}`}>
            <div className="flex justify-between items-start mb-3">
              <AssetSymbolBadge symbol={inv.symbol} name={inv.name} isDarkMode={isDarkMode} />
              <span className={`text-[10px] font-bold px-2 py-0.5 rounded ${inv.trend === 'up' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-red-500/10 text-red-400'}`}>
                {inv.change > 0 ? '+' : ''}{inv.change}%
              </span>
            </div>
            <p className={`text-xs font-bold ${isDarkMode ? 'text-slate-500' : 'text-slate-600'}`}>{inv.name}</p>
            <p className={`text-lg font-bold mt-1 font-display ${isDarkMode ? 'text-white' : 'text-slate-950'}`}>{formatCurrency(inv.amount)}</p>
          </div>
        )) : (
          <div className="sm:col-span-3">
            <EmptyState icon={TrendingUp} title="No Investments" description="Start growing your wealth by exploring the market." isDarkMode={isDarkMode} />
          </div>
        )}
      </div>

      <div className={`glass p-6 rounded-[2.5rem] border h-[350px] shaded-border ${isDarkMode ? 'border-white/5' : 'border-black/10 shadow-lg'}`}>
         <div className="flex items-center justify-between mb-8">
          <h3 className={`font-bold flex items-center gap-2 ${isDarkMode ? 'text-white' : 'text-slate-950 font-bold'}`}><BarChart3 className="w-5 h-5 text-indigo-400" /> Spending Trend</h3>
          <div className="flex gap-2">
            <span className={`px-3 py-1 rounded-full text-[10px] font-bold cursor-pointer ${isDarkMode ? 'bg-white/5 text-slate-400' : 'bg-black/5 text-slate-600'}`}>Monthly</span>
            <span className="px-3 py-1 rounded-full text-[10px] font-bold bg-indigo-600 text-white cursor-pointer">Weekly</span>
          </div>
        </div>
        <div className="w-full h-[240px]">
          {MOCK_STATS.length > 0 ? (
            <ResponsiveContainer width="100%" height="100%">
              <AreaChart data={MOCK_STATS}>
                <defs>
                  <linearGradient id="colorInc" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#4F46E5" stopOpacity={0.3}/>
                    <stop offset="95%" stopColor="#4F46E5" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorPrev" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#818CF8" stopOpacity={0.1}/>
                    <stop offset="95%" stopColor="#818CF8" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#ffffff10" vertical={false} />
                <XAxis dataKey="name" stroke="#ffffff40" fontSize={12} tickLine={false} axisLine={false} />
                <YAxis hide />
                <Tooltip content={<CustomTooltip isDarkMode={isDarkMode} />} />
                <Area 
                  type="monotone" 
                  dataKey="prevIncome" 
                  name="Last Month"
                  stroke="#818CF8" 
                  strokeWidth={2} 
                  strokeDasharray="5 5"
                  fillOpacity={1} 
                  fill="url(#colorPrev)" 
                />
                <Area 
                  type="monotone" 
                  dataKey="income" 
                  name="Current Month"
                  stroke="#4F46E5" 
                  strokeWidth={3} 
                  fillOpacity={1} 
                  fill="url(#colorInc)" 
                />
              </AreaChart>
            </ResponsiveContainer>
          ) : (
            <div className="flex items-center justify-center h-full text-slate-500 font-bold text-xs uppercase tracking-widest">Insufficient data for chart</div>
          )}
        </div>
      </div>
    </div>

    <div className="md:col-span-4 flex flex-col gap-8">
      <div onClick={() => setIsCardFlipped(!isCardFlipped)} className="perspective-1000 cursor-pointer group">
        <motion.div animate={{ rotateY: isCardFlipped ? 180 : 0 }} className="relative aspect-[1.6/1] preserve-3d transition-transform duration-700">
          <div className="absolute inset-0 rounded-[2rem] p-6 flex flex-col justify-between backface-hidden shadow-2xl border border-white/10 overflow-hidden bg-gradient-to-br from-[#0B0F1C] via-[#101428] to-[#070A12] text-white">
            {/* Fine Luxury Abstract Card Mesh Overlay */}
            <div className="absolute inset-0 opacity-[0.05] pointer-events-none" style={{
              backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
              backgroundSize: '16px 16px'
            }} />
            
            {/* Top row */}
            <div className="flex justify-between items-start relative z-10">
              <div className="flex flex-col">
                <span className="text-[10px] font-bold tracking-[0.2em] text-indigo-400 font-display uppercase">World Elite</span>
                <span className="text-[7px] tracking-[0.25em] text-white/40 font-mono uppercase mt-0.5">Lumina Private</span>
              </div>
              {/* Contactless waves icon */}
              <div className="flex items-center gap-3">
                <svg className="w-4 h-4 text-white/30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                  <path d="M5 19.5c0-1.5.5-3 1.5-4s2.5-1.5 4-1.5" />
                  <path d="M1.5 19.5C1.5 13.5 6 9 12 9" />
                  <path d="M1 19.5c0-10.5 8.5-19 19-19" />
                </svg>
              </div>
            </div>

            {/* Chip row */}
            <div className="flex items-center relative z-10 -mt-2">
              <div className="w-9 h-7.5 rounded-md bg-gradient-to-r from-[#D4AF37] via-[#FFDF00] to-[#AA7C11] border border-[#AA7C11]/30 p-1 relative shadow overflow-hidden">
                <div className="absolute inset-0 opacity-[0.25] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:4px_3px]" />
                <div className="w-full h-full border border-yellow-800/20 rounded-sm relative">
                  <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-yellow-900/30 -translate-y-1/2" />
                  <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-yellow-900/30 -translate-x-1/2" />
                </div>
              </div>
            </div>

            {/* Numbers & Holder info */}
            <div className="relative z-10 w-full">
              <p className="text-lg md:text-xl font-mono tracking-[0.18em] mb-4 text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.5)] font-bold">
                5422 1190 2234 8842
              </p>
              
              <div className="flex justify-between items-end">
                <div className="flex flex-col">
                  <span className="text-[7px] text-white/40 uppercase tracking-[0.15em] font-medium font-mono">Card Holder</span>
                  <span className="text-xs font-semibold text-white/90 tracking-wide uppercase font-display">Alex Sterling</span>
                </div>
                <div className="flex flex-col text-center pr-12">
                  <span className="text-[7px] text-white/40 uppercase tracking-[0.15em] font-medium font-mono">Expires</span>
                  <span className="text-xs font-semibold text-white/90 tracking-wide font-display">09/27</span>
                </div>
                {/* MasterCard circles in bottom-right */}
                <div className="absolute right-0 bottom-[-4px] flex items-center">
                  <div className="relative w-10 h-7.5">
                    <div className="absolute left-0 w-6 h-6 rounded-full bg-[#EB001B] opacity-95" />
                    <div className="absolute right-0 w-6 h-6 rounded-full bg-[#F9A01B] opacity-90" />
                    <div className="absolute left-3 w-4 h-6 rounded-l-full bg-[#FF5F00] opacity-95 mix-blend-color-burn" />
                  </div>
                </div>
              </div>
            </div>
          </div>
          <div className="absolute inset-0 rounded-[2rem] p-6 flex flex-col justify-between rotate-y-180 backface-hidden bg-gradient-to-br from-[#07090F] via-[#0E121E] to-[#04060B] border border-white/10 shadow-2xl text-white">
            <div className="w-full h-10 bg-[#020305] absolute left-0 right-0 top-6"></div>
            <div className="mt-16 flex items-center gap-4 relative z-10">
              <div className="h-8 flex-1 bg-white/15 rounded border border-white/10 flex items-center justify-end px-3 font-mono text-xs italic tracking-widest text-slate-300">
                Authorized Signature
              </div>
              <div className="w-12 h-8 bg-white text-[#0B0F1C] rounded font-mono text-xs font-bold flex items-center justify-center tracking-widest shadow-inner">
                421
              </div>
            </div>
            <div className="flex justify-between items-end text-[7px] text-white/30 font-mono tracking-widest uppercase relative z-10">
              <span>Lumina Private Banking</span>
              <span>Issued in the US</span>
            </div>
          </div>
        </motion.div>
      </div>

      <div className={`glass p-6 rounded-[2.5rem] border shaded-border ${isDarkMode ? 'border-white/5' : 'border-black/10 shadow-lg'}`}>
        <h3 className={`font-bold mb-6 flex items-center gap-2 ${isDarkMode ? 'text-white' : 'text-slate-950 font-bold'}`}><Target className="w-5 h-5 text-emerald-400" /> Savings Goals</h3>
        <div className="space-y-6">
          {MOCK_GOALS.length > 0 ? MOCK_GOALS.map(goal => (
            <div key={goal.id} className="space-y-2">
              <div className="flex justify-between items-center text-xs">
                <span className={`font-bold flex items-center gap-2 ${isDarkMode ? 'text-white' : 'text-slate-950 font-bold'}`}>
                  <span className="text-indigo-400">
                    {goal.icon === 'car' ? <ArrowUpRight className="w-4 h-4" /> : <Smartphone className="w-4 h-4" />}
                  </span> 
                  {goal.title}
                </span>
                <span className={`font-bold ${isDarkMode ? 'text-slate-400' : 'text-slate-600'}`}>{Math.round((goal.currentAmount/goal.targetAmount)*100)}%</span>
              </div>
              <div className={`h-2 rounded-full overflow-hidden ${isDarkMode ? 'bg-white/5' : 'bg-black/5'}`}>
                <motion.div initial={{ width: 0 }} animate={{ width: `${(goal.currentAmount/goal.targetAmount)*100}%` }} className="h-full bg-indigo-500 rounded-full" />
              </div>
            </div>
          )) : (
            <EmptyState icon={Target} title="No Goals Set" description="Define your dreams and start saving towards them." isDarkMode={isDarkMode} />
          )}
        </div>
      </div>

      <div className={`glass p-6 rounded-[2.5rem] border flex-1 min-h-[300px] shaded-border ${isDarkMode ? 'border-white/5' : 'border-black/10 shadow-lg'}`}>
        <div className="flex items-center justify-between mb-4">
          <h3 className={`font-bold ${isDarkMode ? 'text-white' : 'text-slate-950 font-bold'}`}>Recent Activity</h3>
          <button 
            onClick={() => setShowHistoryModal(true)}
            className={`text-[10px] font-bold hover:text-indigo-300 transition-colors uppercase tracking-widest ${isDarkMode ? 'text-indigo-400' : 'text-indigo-600'}`}
          >
            View All
          </button>
        </div>
        <div className="space-y-4">
          {transactions.length > 0 ? transactions.slice(0, 3).map(tx => (
            <div key={tx.id} onClick={() => { setSelectedReceiptTx(tx); setShowReceiptModal(true); }}>
              <TransactionItem tx={tx} isDarkMode={isDarkMode} getIcon={getIcon} />
            </div>
          )) : (
            <EmptyState icon={ArrowLeftRight} title="No Activity" description="Your transaction history will appear here once you start moving funds." isDarkMode={isDarkMode} />
          )}
        </div>
      </div>
    </div>
  </motion.div>
));

const WalletTabContent = React.memo(({ 
  isDarkMode, 
  selectedWalletCard, 
  setSelectedWalletCard,
  handleAction
}: {
  isDarkMode: boolean,
  selectedWalletCard: string | null,
  setSelectedWalletCard: (id: string | null) => void,
  handleAction: (msg: string) => void
}) => (
  <motion.div key="wallet" initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }} exit={{ opacity: 0, x: -20 }} className="max-w-4xl mx-auto space-y-8">
    <div className="flex items-center justify-between">
      <h2 className={`text-3xl font-bold font-display ${isDarkMode ? 'text-white' : 'text-slate-950 font-bold'}`}>Your Wallet</h2>
      <button onClick={() => handleAction('Card addition is currently restricted to verified accounts.')} className="px-6 py-3 bg-indigo-600 rounded-2xl text-white text-sm font-bold shadow-lg shadow-indigo-600/20 cursor-pointer">+ Add Card</button>
    </div>
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-start">
      {MOCK_CARDS.map(card => {
        const isExpanded = selectedWalletCard === card.id;
        return (
          <motion.div 
            key={card.id} 
            layout
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            whileHover={!isExpanded ? { 
              y: -8, 
              scale: 1.02,
              boxShadow: isDarkMode 
                ? '0 25px 50px -12px rgba(99, 102, 241, 0.25)' 
                : '0 25px 50px -12px rgba(0, 0, 0, 0.1)'
            } : {}}
            onClick={() => setSelectedWalletCard(isExpanded ? null : card.id)}
            className={`glass rounded-[2.5rem] p-8 border cursor-pointer transition-all duration-500 overflow-hidden h-fit relative group ${
              isExpanded 
                ? 'border-indigo-500/50 bg-indigo-950/20 ring-1 ring-indigo-500/20 shadow-2xl' 
                : `${isDarkMode ? 'border-white/10 hover:border-white/20' : 'border-black/5 hover:border-black/10'}`
            }`}
          >
            {/* Dynamic Background Glow */}
            <div className={`absolute -inset-24 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none rounded-full blur-[80px] ${
              card.color === 'indigo' ? 'bg-indigo-500/10' : 'bg-slate-500/10'
            }`} />

            {/* Fine Luxury Abstract Card Mesh Overlay */}
            <div className="absolute inset-0 opacity-[0.03] pointer-events-none" style={{
              backgroundImage: 'radial-gradient(circle at 1px 1px, white 1px, transparent 0)',
              backgroundSize: '16px 16px'
            }} />

            <motion.div layout className="flex justify-between items-start mb-8 relative z-10">
              <div className="flex flex-col">
                <span className="text-[10px] font-bold tracking-[0.2em] text-indigo-400 font-display uppercase">
                  {card.cardType === 'mastercard' ? 'World Elite' : 'Infinite Private'}
                </span>
                <span className="text-[7px] tracking-[0.25em] text-white/40 font-mono uppercase mt-0.5">Lumina Member</span>
              </div>
              <svg className="w-4 h-4 text-white/30" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round">
                <path d="M5 19.5c0-1.5.5-3 1.5-4s2.5-1.5 4-1.5" />
                <path d="M1.5 19.5C1.5 13.5 6 9 12 9" />
                <path d="M1 19.5c0-10.5 8.5-19 19-19" />
              </svg>
            </motion.div>

            {/* Chip row */}
            <motion.div layout className="flex items-center relative z-10 mb-6">
              <div className="w-8 h-6.5 rounded-md bg-gradient-to-r from-[#D4AF37] via-[#FFDF00] to-[#AA7C11] border border-[#AA7C11]/30 p-1 relative shadow overflow-hidden">
                <div className="absolute inset-0 opacity-[0.25] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:4px_3px]" />
                <div className="w-full h-full border border-yellow-800/20 rounded-sm relative">
                  <div className="absolute top-1/2 left-0 right-0 h-[1px] bg-yellow-900/30 -translate-y-1/2" />
                  <div className="absolute left-1/2 top-0 bottom-0 w-[1px] bg-yellow-900/30 -translate-x-1/2" />
                </div>
              </div>
            </motion.div>
            
            <motion.p layout className="text-xl md:text-2xl font-mono tracking-[0.16em] mb-8 relative z-10 text-white drop-shadow-[0_2px_4px_rgba(0,0,0,0.4)]">
              {isExpanded ? card.cardNumber : `**** **** **** ${card.cardNumber.slice(-4)}`}
            </motion.p>
            
            <motion.div layout className="flex justify-between items-end relative z-10">
              <div className="flex flex-col">
                <p className="text-[7px] text-white/40 uppercase tracking-[0.15em] font-medium font-mono">Card Holder</p>
                <p className="font-semibold mt-1 uppercase text-xs text-white/95 tracking-wide font-display">{card.cardHolder}</p>
              </div>
              <div className="flex flex-col text-center pr-12">
                <p className="text-[7px] text-white/40 uppercase tracking-[0.15em] font-medium font-mono">Expires</p>
                <p className="font-semibold mt-1 text-xs text-white/95 tracking-wide font-display">{card.expiryDate}</p>
              </div>
              {/* Brand logo in bottom-right */}
              <div className="absolute right-0 bottom-0 flex items-center">
                {card.cardType === 'mastercard' ? (
                  <div className="relative w-9 h-6.5">
                    <div className="absolute left-0 w-5.5 h-5.5 rounded-full bg-[#EB001B] opacity-95" />
                    <div className="absolute right-0 w-5.5 h-5.5 rounded-full bg-[#F9A01B] opacity-90" />
                    <div className="absolute left-2.5 w-4 h-5.5 rounded-l-full bg-[#FF5F00] opacity-95 mix-blend-color-burn" />
                  </div>
                ) : (
                  <span className="text-xs font-black italic tracking-widest text-[#1A1F71] bg-white px-2 py-0.5 rounded border border-slate-200/50">VISA</span>
                )}
              </div>
            </motion.div>

            <AnimatePresence>
              {isExpanded && (
                <motion.div 
                  initial={{ opacity: 0, height: 0 }}
                  animate={{ opacity: 1, height: 'auto' }}
                  exit={{ opacity: 0, height: 0 }}
                  className={`mt-10 pt-10 border-t grid grid-cols-2 gap-8 relative z-10 ${isDarkMode ? 'border-white/5' : 'border-black/5'}`}
                >
                  <div>
                    <p className={`text-[10px] opacity-40 uppercase font-bold tracking-widest ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Credit Limit</p>
                    <p className={`text-lg font-bold mt-1 ${isDarkMode ? 'text-white' : 'text-slate-950'}`}>$25,000.00</p>
                  </div>
                  <div>
                    <p className={`text-[10px] opacity-40 uppercase font-bold tracking-widest ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Security CVV</p>
                    <p className="text-lg font-mono font-bold text-indigo-400 mt-1 italic tracking-widest">*** 421</p>
                  </div>
                  <div className="col-span-2">
                    <p className={`text-[10px] opacity-40 uppercase font-bold tracking-widest mb-3 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Settings</p>
                    <div className="flex gap-2">
                      <button onClick={(e) => { e.stopPropagation(); handleAction('Card block submitted for processing.'); }} className={`px-4 py-2 rounded-xl transition-colors text-[10px] font-bold uppercase tracking-widest border ${isDarkMode ? 'bg-white/5 border-white/10 hover:bg-white/20 text-white' : 'bg-black/5 border-black/10 hover:bg-black/20 text-slate-900'}`}>Block Card</button>
                      <button onClick={(e) => { e.stopPropagation(); handleAction('Daily limit management requires MFA.'); }} className={`px-4 py-2 rounded-xl transition-colors text-[10px] font-bold uppercase tracking-widest border ${isDarkMode ? 'bg-white/5 border-white/10 hover:bg-white/20 text-white' : 'bg-black/5 border-black/10 hover:bg-black/20 text-slate-900'}`}>Set Limits</button>
                      <button onClick={(e) => { e.stopPropagation(); setSelectedWalletCard(null); }} className={`px-4 py-2 rounded-xl transition-colors text-[10px] font-bold uppercase tracking-widest border ${isDarkMode ? 'bg-white/5 border-white/10 hover:bg-white/20 text-white' : 'bg-black/5 border-black/10 hover:bg-black/20 text-slate-900'}`}>Hide Details</button>
                    </div>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        );
      })}
    </div>
  </motion.div>
));

const PaymentsTabContent = React.memo(({ 
  isDarkMode, 
  recurringPayments, 
  setShowRecurringModal, 
  setRecurringPayments, 
  getIcon, 
  formatCurrency 
}: {
  isDarkMode: boolean,
  recurringPayments: RecurringPayment[],
  setShowRecurringModal: (show: boolean) => void,
  setRecurringPayments: React.Dispatch<React.SetStateAction<RecurringPayment[]>>,
  getIcon: (name: string) => React.ReactNode,
  formatCurrency: (amount: number) => string
}) => (
  <motion.div key="payments" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="space-y-8">
    <div className="flex justify-between items-center">
      <div>
        <h2 className={`text-3xl font-bold font-display ${isDarkMode ? 'text-white' : 'text-slate-950 font-bold'}`}>Recurring Payments</h2>
        <p className="text-sm text-slate-500 mt-1">Manage your subscriptions and automated bills</p>
      </div>
      <button 
        onClick={() => setShowRecurringModal(true)}
        className="px-6 py-3 bg-indigo-600 rounded-2xl text-white text-sm font-bold shadow-lg shadow-indigo-600/20 cursor-pointer flex items-center gap-2"
      >
        <Plus className="w-4 h-4" /> New Automation
      </button>
    </div>

    <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-3 gap-6">
      {recurringPayments.map(payment => (
        <div key={payment.id} className={`glass p-8 rounded-[2.5rem] border hover:bg-white/5 transition-all group relative overflow-hidden ${isDarkMode ? 'border-white/5' : 'border-black/5 shadow-md'}`}>
          <div className="flex justify-between items-start mb-8">
            <div className="flex items-center gap-4">
              <div className="w-12 h-12 rounded-2xl bg-indigo-500/10 flex items-center justify-center text-indigo-400">
                {getIcon(payment.iconName)}
              </div>
              <div>
                <h4 className={`font-bold text-lg ${isDarkMode ? 'text-white' : 'text-slate-950 font-bold'}`}>{payment.title}</h4>
                <p className="text-[10px] text-slate-500 uppercase font-bold tracking-widest">{payment.category}</p>
              </div>
            </div>
            <div className={`px-3 py-1 rounded-full text-[10px] font-bold uppercase tracking-widest ${payment.status === 'active' ? 'bg-emerald-500/10 text-emerald-400' : 'bg-rose-500/10 text-rose-400'}`}>
              {payment.status}
            </div>
          </div>

          <div className="space-y-6">
            <div className="flex justify-between items-end">
              <div>
                <p className={`text-[10px] opacity-40 uppercase font-bold tracking-widest mb-1 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Amount</p>
                <p className={`text-2xl font-bold font-mono ${isDarkMode ? 'text-white' : 'text-slate-950'}`}>{formatCurrency(payment.amount)}</p>
              </div>
              <div className="text-right">
                <p className={`text-[10px] opacity-40 uppercase font-bold tracking-widest mb-1 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Frequency</p>
                <p className="text-xs font-bold text-indigo-400 uppercase tracking-widest bg-indigo-500/10 px-2 py-1 rounded-lg">Every {payment.frequency}</p>
              </div>
            </div>

            <div className={`pt-6 border-t flex justify-between items-center ${isDarkMode ? 'border-white/5' : 'border-black/5'}`}>
              <div className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-slate-500" />
                <div>
                  <p className={`text-[9px] opacity-40 uppercase font-bold tracking-widest leading-none ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Next Billing</p>
                  <p className={`text-xs font-bold mt-0.5 ${isDarkMode ? 'text-slate-300' : 'text-slate-600'}`}>{payment.nextDate}</p>
                </div>
              </div>
              <div className="flex gap-2">
                <button 
                  onClick={() => {
                    setRecurringPayments(prev => prev.map(p => p.id === payment.id ? { ...p, status: p.status === 'active' ? 'paused' : 'active' } : p));
                  }}
                  className={`p-3 rounded-xl transition-colors text-slate-400 hover:text-white cursor-pointer ${isDarkMode ? 'bg-white/5 hover:bg-white/10' : 'bg-black/5 hover:bg-black/10'}`}
                >
                  {payment.status === 'active' ? <PauseCircle className="w-5 h-5" /> : <CheckCircle2 className="w-5 h-5" />}
                </button>
                <button className={`p-3 rounded-xl transition-colors text-slate-400 hover:text-white cursor-pointer ${isDarkMode ? 'bg-white/5 hover:bg-white/10' : 'bg-black/5 hover:bg-black/10'}`}>
                  <Settings className="w-5 h-5" />
                </button>
              </div>
            </div>
          </div>

          <div className="absolute -right-4 -bottom-4 w-24 h-24 bg-white/5 rounded-full blur-3xl pointer-events-none group-hover:bg-indigo-500/10 transition-colors" />
        </div>
      ))}
    </div>

    {/* Recurring Stats */}
    <div className={`glass p-8 rounded-[3rem] border overflow-hidden relative ${isDarkMode ? 'border-white/5' : 'border-black/5 shadow-lg'}`}>
      <div className="relative z-10 grid grid-cols-1 md:grid-cols-3 gap-8">
        <div>
          <p className="text-[10px] uppercase font-bold text-slate-500 tracking-widest mb-2">Total Monthly Commitments</p>
          <p className={`text-4xl font-bold font-mono ${isDarkMode ? 'text-white' : 'text-slate-950'}`}>
            {formatCurrency(recurringPayments.reduce((acc, curr) => acc + (curr.status === 'active' ? curr.amount : 0), 0))}
          </p>
        </div>
        <div>
          <p className="text-[10px] uppercase font-bold text-slate-500 tracking-widest mb-2">Upcoming in next 7 days</p>
          <p className="text-4xl font-bold text-indigo-400 font-mono">2 Payments</p>
        </div>
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 rounded-2xl bg-indigo-600 flex items-center justify-center shadow-lg shadow-indigo-600/30">
            <Repeat className="w-6 h-6 text-white" />
          </div>
          <div>
            <p className={`text-sm font-bold italic ${isDarkMode ? 'text-white' : 'text-slate-950'}`}>Optimize your spend</p>
            <p className="text-xs text-slate-400">AI found $45 in unused subscriptions</p>
          </div>
        </div>
      </div>
      <div className="absolute top-0 right-0 w-[500px] h-full bg-gradient-to-l from-indigo-600/5 to-transparent pointer-events-none" />
    </div>
  </motion.div>
));

const StatsTabContent = React.memo(({ isDarkMode }: { isDarkMode: boolean }) => (
  <motion.div key="stats" initial={{ opacity: 0, scale: 0.95 }} animate={{ opacity: 1, scale: 1 }} exit={{ opacity: 0, scale: 0.95 }} className="space-y-8">
    <div className="grid grid-cols-1 md:grid-cols-12 gap-8">
      <div className={`md:col-span-8 glass p-8 rounded-[2.5rem] border ${isDarkMode ? 'border-white/10 text-white' : 'border-black/10 text-slate-950 shadow-md'}`}>
         <h3 className="text-xl font-bold mb-8">Performance</h3>
         <div className="h-[400px]">
          <ResponsiveContainer width="100%" height="100%">
            <BarChart data={MOCK_STATS}>
              <CartesianGrid strokeDasharray="3 3" stroke={isDarkMode ? "#ffffff05" : "#00000005"} vertical={false} />
              <XAxis dataKey="name" stroke={isDarkMode ? "#ffffff40" : "#00000040"} fontSize={12} tickLine={false} axisLine={false} />
              <YAxis hide />
              <Tooltip content={<CustomTooltip isDarkMode={isDarkMode} />} />
              <Bar dataKey="income" fill="#4F46E5" radius={[6, 6, 0, 0]} />
              <Bar dataKey="expense" fill="#f43f5e" radius={[6, 6, 0, 0]} />
            </BarChart>
          </ResponsiveContainer>
         </div>
      </div>
    </div>
  </motion.div>
));

const ProfileTabContent = React.memo(({ 
  isDarkMode, 
  setIsLoggedIn 
}: { 
  isDarkMode: boolean, 
  setIsLoggedIn: (val: boolean) => void 
}) => (
  <motion.div key="profile" initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="max-w-2xl mx-auto space-y-6">
    <div className={`glass p-10 rounded-[3rem] text-center border ${isDarkMode ? 'border-white/10' : 'border-black/10 shadow-lg'}`}>
      <div className="w-32 h-32 rounded-full mx-auto p-1 bg-gradient-to-tr from-indigo-500 to-blue-400 mb-6">
        <img src={MOCK_USER.avatarUrl} className="w-full h-full rounded-full object-cover border-4 border-slate-900" />
      </div>
      <h2 className={`text-3xl font-bold ${isDarkMode ? 'text-white' : 'text-slate-950 font-bold'}`}>{MOCK_USER.name}</h2>
      <p className="text-sm text-slate-500 mt-2">{MOCK_USER.name.toLowerCase().replace(' ','')}@apex.infinite</p>
    </div>
    <div className="space-y-4">
      {[
        { icon: <ShieldCheck />, label: 'Security', desc: 'Secure your vault' },
        { icon: <Smartphone />, label: 'Notifications', desc: 'Manage your alerts' },
      ].map(item => (
        <button key={item.label} className={`w-full text-left p-6 glass rounded-2xl flex items-center justify-between group cursor-pointer border transition-all ${isDarkMode ? 'border-white/5 hover:bg-white/5' : 'border-black/5 shadow-md hover:bg-black/5'}`}>
          <div className="flex items-center gap-5">
            <div className={`w-12 h-12 rounded-xl flex items-center justify-center ${isDarkMode ? 'bg-white/5 text-slate-300' : 'bg-black/5 text-slate-700'}`}>{item.icon}</div>
            <div><p className={`font-bold text-sm ${isDarkMode ? 'text-white' : 'text-slate-950'}`}>{item.label}</p><p className="text-xs text-slate-500">{item.desc}</p></div>
          </div>
          <ChevronRight className="w-5 h-5 text-slate-700" />
        </button>
      ))}
      
      <button 
        onClick={() => setIsLoggedIn(false)}
        className="w-full text-left p-6 glass rounded-2xl flex items-center justify-between group cursor-pointer hover:bg-red-500/10 transition-all border border-red-500/10"
      >
        <div className="flex items-center gap-5">
          <div className="w-12 h-12 rounded-xl bg-red-500/10 flex items-center justify-center text-red-500">
            <ShieldCheck className="w-6 h-6 text-white" />
          </div>
          <div>
            <p className="font-bold text-red-500 text-sm">Sign Out</p>
            <p className="text-xs text-red-500/60">Securely exit your session</p>
          </div>
        </div>
        <LogOut className="w-5 h-5 text-red-500/30" />
      </button>
    </div>
  </motion.div>
));

const EmptyState = React.memo(({ icon: Icon, title, description, isDarkMode }: { icon: any, title: string, description: string, isDarkMode: boolean }) => (
  <div className="flex flex-col items-center justify-center py-12 px-6 text-center animate-in fade-in zoom-in duration-500">
    <div className={`w-20 h-20 rounded-3xl flex items-center justify-center mb-6 ${isDarkMode ? 'bg-white/5 text-slate-500' : 'bg-black/5 text-slate-400'}`}>
      <Icon className="w-10 h-10 opacity-50" />
    </div>
    <h4 className={`text-lg font-bold mb-2 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{title}</h4>
    <p className="text-sm text-slate-500 max-w-xs">{description}</p>
  </div>
));

const ReceiptModal = React.memo(({ 
  tx, 
  onClose, 
  isDarkMode, 
  formatCurrency 
}: { 
  tx: Transaction, 
  onClose: () => void, 
  isDarkMode: boolean, 
  formatCurrency: (amount: number) => string 
}) => {
  const handlePrint = () => {
    window.print();
  };

  const handleDownload = () => {
    // Simple mock download
    const content = `Receipt: ${tx.title}\nAmount: ${formatCurrency(tx.amount)}\nDate: ${tx.date}\nCategory: ${tx.category}`;
    const blob = new Blob([content], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url;
    link.download = `receipt-${tx.id}.txt`;
    link.click();
  };

  return (
    <div className="fixed inset-0 z-[110] flex items-center justify-center p-6 backdrop-blur-xl">
      <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} onClick={onClose} className="absolute inset-0 bg-slate-950/40" />
      <motion.div 
        initial={{ opacity: 0, scale: 0.9, y: 20 }} 
        animate={{ opacity: 1, scale: 1, y: 0 }} 
        className={`relative w-full max-w-md glass p-10 rounded-[3rem] border shadow-2xl print:shadow-none print:border-none ${isDarkMode ? 'border-white/10' : 'border-black/10'}`}
      >
        <div className="text-center mb-8">
          <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-indigo-600/30">
            <ShieldCheck className="w-8 h-8 text-white" />
          </div>
          <h3 className={`text-2xl font-bold font-display ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{tx.type === 'incoming' ? 'Credit Advice' : 'Payment Receipt'}</h3>
          <p className="text-xs text-slate-500 uppercase tracking-widest font-bold mt-1">Ref: {tx.id.toUpperCase()}</p>
        </div>

        <div className={`space-y-6 py-8 border-y print:border-slate-200 ${isDarkMode ? 'border-white/5' : 'border-black/5'}`}>
          <div className="flex justify-between items-center">
            <span className="text-xs text-slate-500 font-bold uppercase tracking-widest">Amount</span>
            <span className={`text-2xl font-bold font-mono ${tx.type === 'incoming' ? 'text-emerald-400' : (isDarkMode ? 'text-white' : 'text-slate-900')}`}>
              {tx.type === 'incoming' ? '+' : '-'}{formatCurrency(tx.amount)}
            </span>
          </div>
          <div className="flex justify-between items-center text-sm">
            <span className="text-slate-500">Beneficiary</span>
            <span className={`font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{tx.title}</span>
          </div>
          <div className="flex justify-between items-center text-sm">
            <span className="text-slate-500">Date</span>
            <span className={`font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{tx.date}</span>
          </div>
          <div className="flex justify-between items-center text-sm">
            <span className="text-slate-500">Category</span>
            <span className={`font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{tx.category}</span>
          </div>
          <div className="flex justify-between items-center text-sm">
            <span className="text-slate-500">Status</span>
            <span className="font-bold text-emerald-400">Success</span>
          </div>
        </div>

        <div className="mt-8 flex gap-4 print:hidden">
          <button onClick={handleDownload} className={`flex-1 py-4 flex items-center justify-center gap-2 rounded-2xl font-bold text-sm transition-all ${isDarkMode ? 'bg-white/5 text-white hover:bg-white/10' : 'bg-black/5 text-slate-900 hover:bg-black/10'}`}>
            <Download className="w-4 h-4" /> PDF
          </button>
          <button onClick={handlePrint} className="flex-1 py-4 flex items-center justify-center gap-2 bg-indigo-600 text-white rounded-2xl font-bold text-sm shadow-lg shadow-indigo-600/20 hover:bg-indigo-500 transition-all">
            <Printer className="w-4 h-4" /> Print
          </button>
        </div>
      </motion.div>
    </div>
  );
});

export default function App() {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [authMode, setAuthMode] = useState<'login' | 'signup'>('login');
  const [activeTab, setActiveTab] = useState('home');
  const [isCardFlipped, setIsCardFlipped] = useState(false);
  const [showTransferModal, setShowTransferModal] = useState(false);
  const [showHistoryModal, setShowHistoryModal] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [unreadNotifications] = useState(3);
  const [selectedWalletCard, setSelectedWalletCard] = useState<string | null>(null);
  const [convertAmount, setConvertAmount] = useState<string>('100');
  const [fromCurrency, setFromCurrency] = useState<string>('USD');
  const [toCurrency, setToCurrency] = useState<string>('EUR');
  const [showRecurringModal, setShowRecurringModal] = useState(false);
  const [showReceiptModal, setShowReceiptModal] = useState(false);
  const [selectedReceiptTx, setSelectedReceiptTx] = useState<Transaction | null>(null);
  const [recurringPayments, setRecurringPayments] = useState(MOCK_RECURRING);
  const [transactions, setTransactions] = useState<Transaction[]>(MOCK_TRANSACTIONS);
  const [searchQuery, setSearchQuery] = useState('');

  const filteredTransactions = React.useMemo(() => {
    if (!searchQuery.trim()) return transactions;
    const q = searchQuery.toLowerCase().trim();
    return transactions.filter(tx => 
      tx.title.toLowerCase().includes(q) || 
      tx.category.toLowerCase().includes(q)
    );
  }, [transactions, searchQuery]);
  const [exchangeRates, setExchangeRates] = useState<ExchangeRate[]>(MOCK_EXCHANGE_RATES);
  const [ratesLoading, setRatesLoading] = useState(false);
  const [isDarkMode, setIsDarkMode] = useState(true);
  const [isBiometricAuthenticating, setIsBiometricAuthenticating] = useState(false);
  const [toasts, setToasts] = useState<{ id: string; message: string; type: 'info' | 'warning' }[]>([]);

  const CATEGORIES = ['Technology', 'Food & Drink', 'Income', 'Entertainment', 'Travel', 'Shopping', 'Software', 'Housing', 'Health', 'Other'];

  const addToast = useCallback((message: string, type: 'info' | 'warning' = 'info') => {
    const id = Math.random().toString(36).substring(2, 9);
    setToasts(prev => [...prev, { id, message, type }]);
    setTimeout(() => {
      setToasts(prev => prev.filter(t => t.id !== id));
    }, 5000);
  }, []);

  const handleRecategorize = (id: string, newCategory: string) => {
    setTransactions(prev => prev.map(tx => tx.id === id ? { ...tx, category: newCategory } : tx));
    addToast(`Transaction updated to ${newCategory}`, 'info');
  };

  const handleAction = (message: string) => {
    addToast(message, 'info');
  };

  const handleCreateAutomation = (e: React.FormEvent) => {
    e.preventDefault();
    addToast('New automation scheduled successfully.', 'info');
    setShowRecurringModal(false);
  };

  const handleBiometricAuth = () => {
    setIsBiometricAuthenticating(true);
    // Simulate biometric check
    setTimeout(() => {
      setIsBiometricAuthenticating(false);
      setIsLoggedIn(true);
      addToast('Biometric authentication successful', 'info');
    }, 2000);
  };

  const previousExchangeRatesRef = React.useRef<ExchangeRate[]>([]);

  const fetchRates = useCallback(async () => {
    setRatesLoading(true);
    // Simulate minor network delay for premium visual loading feedback
    await new Promise((resolve) => setTimeout(resolve, 500));
    try {
      const newRates: ExchangeRate[] = MOCK_EXCHANGE_RATES.map(baseRate => {
        // Daily rate fluctuates around the base value by up to +/- 1.2%
        const fluctuation = 1 + (Math.random() * 0.024 - 0.012);
        const currentRate = parseFloat((baseRate.rate * fluctuation).toFixed(baseRate.code === 'JPY' ? 2 : 4));
        
        // Generate history with continuous progression
        const history = Array.from({ length: 7 }, (_, i) => {
          const date = new Date();
          date.setDate(date.getDate() - (6 - i));
          const dayStr = `${(date.getMonth() + 1).toString().padStart(2, '0')}-${date.getDate().toString().padStart(2, '0')}`;
          
          // Historical variance
          const varianceFluctuation = 1 + (Math.random() * 0.02 - 0.01) + (i - 3) * 0.003;
          const rateVal = parseFloat((baseRate.rate * varianceFluctuation).toFixed(baseRate.code === 'JPY' ? 2 : 4));
          return {
            date: dayStr,
            rate: i === 6 ? currentRate : rateVal
          };
        });

        return {
          ...baseRate,
          rate: currentRate,
          history
        };
      });

      // Detect changes compared to previous fetch
      newRates.forEach(newRate => {
        const oldRate = previousExchangeRatesRef.current.find(r => r.code === newRate.code);
        if (oldRate) {
          const changePercent = ((newRate.rate - oldRate.rate) / oldRate.rate) * 100;
          if (Math.abs(changePercent) >= 1) { // 1% threshold for interactive alerts
            addToast(`Market Shift: ${newRate.code} ${changePercent > 0 ? 'gained' : 'lost'} ${Math.abs(changePercent).toFixed(2)}%`, 'info');
          }
        }
      });

      previousExchangeRatesRef.current = newRates;
      setExchangeRates(newRates);
    } catch (error) {
      setExchangeRates(MOCK_EXCHANGE_RATES);
    } finally {
      setRatesLoading(false);
    }
  }, [addToast]);

  useEffect(() => {
    fetchRates();
  }, []);

  useEffect(() => {
    if (activeTab === 'market') {
      fetchRates();
    }
  }, [activeTab, fetchRates]);

  // Auth Submit Handler
  const handleAuth = (e: React.FormEvent) => {
    e.preventDefault();
    setIsLoggedIn(true);
  };

  if (!isLoggedIn) {
    return (
      <div className={`h-screen transition-all duration-500 font-sans relative overflow-hidden ${isDarkMode ? 'bg-[#060814] text-slate-100' : 'bg-[#f8fafd] text-slate-900'}`}>
        <div className="flex w-full h-screen">
          {/* Left Side: Brand Story & Animation */}
          <div className={`hidden lg:flex w-1/2 relative flex-col justify-between p-20 overflow-hidden border-r ${isDarkMode ? 'bg-[#080b18] border-white/5' : 'bg-slate-900 border-black/5'}`}>
            {/* Animated Background Gradients & Luxury Patterns */}
            <div className="absolute inset-0 pointer-events-none">
              <motion.div 
                animate={{ 
                  scale: [1, 1.25, 1],
                  opacity: [0.25, 0.45, 0.25],
                  rotate: [0, 45, 0]
                }}
                transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -top-1/4 -left-1/4 w-[80%] h-[80%] bg-gradient-to-tr from-indigo-600/30 via-indigo-500/10 to-transparent blur-[140px] rounded-full" 
              />
              <motion.div 
                animate={{ 
                  scale: [1.25, 1, 1.25],
                  opacity: [0.15, 0.35, 0.15],
                  rotate: [360, 315, 360]
                }}
                transition={{ duration: 18, repeat: Infinity, ease: "easeInOut" }}
                className="absolute -bottom-1/4 -right-1/4 w-[80%] h-[80%] bg-gradient-to-bl from-emerald-500/20 via-blue-600/15 to-transparent blur-[140px] rounded-full" 
              />
              {/* Premium Luxury Grid Lines */}
              <div className="absolute inset-0 opacity-[0.03] bg-[linear-gradient(to_right,#808080_1px,transparent_1px),linear-gradient(to_bottom,#808080_1px,transparent_1px)] bg-[size:32px_32px]" />
              {/* Radial backdrop overlay */}
              <div className="absolute inset-0 bg-gradient-to-b from-slate-950/20 via-slate-950/0 to-slate-950/40" />
            </div>

            <div className="relative z-10">
              <motion.div 
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.8 }}
                className="flex items-center gap-4 mb-20"
              >
                <div className="w-12 h-12 flex items-center justify-center relative overflow-hidden group">
                  <LuminaLogo size={42} glow={false} />
                </div>
                <div className="flex flex-col">
                  <span className="text-xl font-black tracking-[0.3em] text-white font-display uppercase leading-none">Lumina</span>
                  <span className="text-[8px] tracking-[0.35em] text-indigo-400 mt-1.5 uppercase font-mono font-bold">Financial Vault</span>
                </div>
              </motion.div>

              <div className="max-w-md">
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.2, duration: 0.8 }}
                >
                  <span className="inline-block py-1 px-3.5 text-[9px] font-bold uppercase tracking-widest text-indigo-300 bg-indigo-500/10 border border-indigo-550/20 rounded-full mb-6">
                    Lumina Private Circle
                  </span>
                </motion.div>
                <motion.h2 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.3, duration: 0.8 }}
                  className="text-5xl font-extrabold text-white mb-6 leading-[1.12] tracking-tight font-display"
                >
                  The Next Era of <br />
                  <span className="text-transparent bg-clip-text bg-gradient-to-r from-indigo-400 via-indigo-300 to-emerald-400 font-black">Wealth Control</span>
                </motion.h2>
                <motion.p 
                  initial={{ opacity: 0, y: 20 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4, duration: 0.8 }}
                  className="text-lg text-slate-300 leading-relaxed font-light"
                >
                  Indulge in a highly optimized private banking experience featuring lightning-fast executions, bespoke asset structures, and modern AI-driven financial summaries.
                </motion.p>
              </div>
            </div>

            <div className="relative z-10">
              <div className="grid grid-cols-2 gap-8 border-t border-white/10 pt-10">
                {[
                  { label: "Assets Secured", val: "$4.2B+" },
                  { label: "Active Investors", val: "120K+" }
                ].map((stat, i) => (
                  <motion.div 
                    key={i}
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.5 + i * 0.1, duration: 0.8 }}
                  >
                    <p className="text-3xl font-black text-white mb-1 font-display tracking-tight bg-gradient-to-r from-white to-slate-300 bg-clip-text text-transparent">{stat.val}</p>
                    <p className="text-[10px] uppercase tracking-[0.2em] font-extrabold text-slate-500">{stat.label}</p>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Right Side: Auth Form */}
          <div className={`w-full lg:w-1/2 flex items-start justify-center p-6 pt-8 md:p-12 md:pt-10 lg:pt-12 relative ${isDarkMode ? 'bg-[#060814]' : 'bg-[#f1f5f9]'}`}>
            {/* Subtle background ambient lights and Lumina branding animations inside right page */}
            <div className="absolute inset-0 pointer-events-none overflow-hidden select-none">
              {/* Radial gradient background lights */}
              <div className={`absolute top-1/4 right-1/4 w-[500px] h-[500px] blur-[150px] rounded-full opacity-[0.12] ${isDarkMode ? 'bg-indigo-500' : 'bg-indigo-300'}`} />
              <div className={`absolute bottom-1/4 left-1/4 w-[500px] h-[500px] blur-[150px] rounded-full opacity-[0.08] ${isDarkMode ? 'bg-emerald-500' : 'bg-emerald-300'}`} />

              {/* Dynamic Rotating Lumina Diamond Brand Rings */}
              <div className="absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 flex items-center justify-center opacity-[0.25] pointer-events-none">
                {/* Outermost Ring */}
                <motion.div 
                  animate={{ rotate: 360 }}
                  transition={{ duration: 40, repeat: Infinity, ease: "linear" }}
                  className={`w-[450px] h-[450px] border rounded-[100px] absolute ${isDarkMode ? 'border-indigo-500/10' : 'border-indigo-500/20'}`}
                  style={{ transformOrigin: 'center' }}
                />
                
                {/* Middle Rotating Diamond Frame */}
                <motion.div 
                  animate={{ rotate: -360 }}
                  transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
                  className={`w-[325px] h-[325px] border-2 rotate-45 absolute ${isDarkMode ? 'border-indigo-400/5' : 'border-indigo-400/15'}`}
                  style={{ transformOrigin: 'center', borderRadius: '40px' }}
                />

                {/* Inner Spinning Ring */}
                <motion.div 
                  animate={{ rotate: 180 }}
                  transition={{ duration: 15, repeat: Infinity, ease: "easeInOut" }}
                  className={`w-[220px] h-[220px] border border-dashed rounded-full absolute ${isDarkMode ? 'border-emerald-500/10' : 'border-emerald-500/20'}`}
                  style={{ transformOrigin: 'center' }}
                />

                {/* Inner Glow Center */}
                <motion.div 
                  animate={{ scale: [0.8, 1.25, 0.8], opacity: [0.3, 0.6, 0.3] }}
                  transition={{ duration: 8, repeat: Infinity, ease: "easeInOut" }}
                  className={`w-[120px] h-[120px] rounded-full filter blur-xl absolute ${isDarkMode ? 'bg-gradient-to-tr from-indigo-500/20 to-emerald-500/20' : 'bg-gradient-to-tr from-indigo-500/10 to-emerald-500/10'}`}
                />
              </div>

              {/* Floating Premium Diamond Sparks & Light Particle Streams */}
              <div className="absolute inset-0">
                {Array.from({ length: 6 }).map((_, idx) => {
                  const sizes = [15, 24, 18, 30, 12, 22];
                  const size = sizes[idx % sizes.length];
                  const initialRot = idx * 60;
                  const delays = [0, 1.5, 3.2, 0.8, 4.5, 2.1];
                  const durations = [12, 18, 15, 22, 14, 20];
                  
                  // Coordinate positions offset
                  const lefts = ["15%", "85%", "75%", "20%", "45%", "80%"];
                  const tops = ["20%", "30%", "75%", "80%", "10%", "65%"];

                  return (
                    <motion.div
                      key={idx}
                      initial={{ 
                        opacity: 0, 
                        scale: 0.5, 
                        x: 0, 
                        y: 0, 
                        rotate: initialRot 
                      }}
                      animate={{ 
                        opacity: [0, 0.35, 0.35, 0],
                        scale: [0.6, 1.1, 0.8, 0.6],
                        y: [-25, 25, -25],
                        rotate: [initialRot, initialRot + 360]
                      }}
                      transition={{ 
                        duration: durations[idx], 
                        repeat: Infinity, 
                        ease: "easeInOut",
                        delay: delays[idx]
                      }}
                      className="absolute"
                      style={{
                        left: lefts[idx],
                        top: tops[idx],
                      }}
                    >
                      <svg 
                        width={size} 
                        height={size} 
                        viewBox="0 0 24 24" 
                        fill="none" 
                        stroke="currentColor" 
                        strokeWidth="1.5" 
                        className={isDarkMode ? 'text-indigo-400/25' : 'text-indigo-500/35'}
                      >
                        <path d="M12 2L2 12l10 10 10-10L12 2z" />
                      </svg>
                    </motion.div>
                  );
                })}
              </div>
            </div>



            <motion.div 
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.6 }}
              className={`w-full max-w-md px-5 py-4 md:px-6 md:py-5 rounded-3xl border backdrop-blur-xl transition-all ${
                isDarkMode 
                  ? 'bg-gradient-to-b from-white/[0.03] to-white/[0.01] border-white/5 shadow-[0_24px_60px_-15px_rgba(0,0,0,0.6)]' 
                  : 'bg-white border-slate-200/60 shadow-[0_24px_50px_-15px_rgba(79,70,229,0.05)]'
              }`}
            >
              <div className="mb-2 lg:hidden">
                <div className="flex items-center gap-3">
                  <div className="w-9 h-9 flex items-center justify-center">
                    <LuminaLogo size={36} glow={false} />
                  </div>
                  <span className={`text-sm font-black tracking-[0.25em] uppercase font-display block leading-none ${isDarkMode ? 'text-white' : 'text-slate-950'}`}>LUMINA</span>
                </div>
              </div>

              <div className="mb-3 text-left">
                <h1 className={`text-3xl font-bold tracking-tight mb-2.5 font-display ${isDarkMode ? 'text-white' : 'text-slate-950'}`}>
                  {authMode === 'login' ? 'Welcome Back' : 'Get Started'}
                </h1>
                <p className={`text-sm font-medium ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`}>
                  {authMode === 'login' 
                    ? 'Sign in to access your premium financial vault' 
                    : 'Join thousands of elite traders around the world'}
                </p>
              </div>

              <form onSubmit={handleAuth} className="space-y-3">
                <AnimatePresence mode="wait">
                  {authMode === 'signup' && (
                    <motion.div 
                      key="name" 
                      initial={{ opacity: 0, y: -10 }} 
                      animate={{ opacity: 1, y: 0 }} 
                      exit={{ opacity: 0, y: -10 }}
                      className="space-y-2"
                    >
                      <label className={`text-[10px] uppercase font-extrabold tracking-widest block ml-1 ${isDarkMode ? 'text-slate-400' : 'text-slate-650'}`}>Full Name</label>
                      <div className="relative group">
                        <UserIcon className={`absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 transition-colors ${isDarkMode ? 'text-slate-500 group-focus-within:text-indigo-405' : 'text-slate-400 group-focus-within:text-indigo-600'}`} />
                        <input 
                          type="text"
                          required
                          className={`w-full rounded-2xl py-2.5 pl-11 pr-5 text-sm transition-all border outline-none font-medium focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 ${
                            isDarkMode 
                              ? 'bg-white/[0.02] border-white/5 hover:border-white/10 text-white placeholder-slate-500' 
                              : 'bg-slate-50 border-slate-200 hover:border-slate-300 text-slate-900 placeholder-slate-400'
                          }`} 
                          placeholder="Your complete name" 
                        />
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                <div className="space-y-2">
                  <label className={`text-[10px] uppercase font-extrabold tracking-widest block ml-1 ${isDarkMode ? 'text-slate-400' : 'text-slate-650'}`}>Email Address</label>
                  <div className="relative group">
                    <Globe className={`absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 transition-colors ${isDarkMode ? 'text-slate-500 group-focus-within:text-indigo-405' : 'text-slate-400 group-focus-within:text-indigo-600'}`} />
                    <input 
                      type="email" 
                      required 
                      className={`w-full rounded-2xl py-2.5 pl-11 pr-5 text-sm transition-all border outline-none font-medium focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 ${
                        isDarkMode 
                          ? 'bg-white/[0.02] border-white/5 hover:border-white/10 text-white placeholder-slate-500' 
                          : 'bg-slate-50 border-slate-200 hover:border-slate-300 text-slate-900 placeholder-slate-400'
                      }`} 
                      placeholder="name@example.com" 
                    />
                  </div>
                </div>

                <div className="space-y-2">
                  <div className="flex justify-between items-center px-1">
                    <label className={`text-[10px] uppercase font-extrabold tracking-widest block ${isDarkMode ? 'text-slate-400' : 'text-slate-655'}`}>Secure Password</label>
                    {authMode === 'login' && (
                      <button type="button" className={`text-[10px] font-extrabold hover:text-indigo-500 transition-colors uppercase tracking-widest ${isDarkMode ? 'text-indigo-400' : 'text-indigo-650'}`}>Forgot Password?</button>
                    )}
                  </div>
                  <div className="relative group">
                    <ShieldCheck className={`absolute left-4 top-1/2 -translate-y-1/2 w-4.5 h-4.5 transition-colors ${isDarkMode ? 'text-slate-500 group-focus-within:text-indigo-405' : 'text-slate-400 group-focus-within:text-indigo-600'}`} />
                    <input 
                      type="password" 
                      required 
                      className={`w-full rounded-2xl py-2.5 pl-11 pr-5 text-sm transition-all border outline-none font-medium focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 ${
                        isDarkMode 
                          ? 'bg-white/[0.02] border-white/5 hover:border-white/10 text-white placeholder-slate-500' 
                          : 'bg-slate-50 border-slate-200 hover:border-slate-300 text-slate-900 placeholder-slate-400'
                      }`} 
                      placeholder="••••••••••••" 
                    />
                  </div>
                </div>

                <div className="pt-1">
                  <motion.button 
                    whileHover={{ scale: 1.01, y: -1 }}
                    whileTap={{ scale: 0.99 }}
                    className={`w-full py-2.5 rounded-2xl font-bold transition-all text-sm cursor-pointer border text-center shadow-lg flex items-center justify-center ${
                      isDarkMode 
                        ? 'bg-indigo-600 hover:bg-indigo-500 border-indigo-500 text-white shadow-indigo-950/20 hover:shadow-indigo-600/10' 
                        : 'bg-indigo-600 hover:bg-indigo-700 border-indigo-600 text-white shadow-indigo-600/10 hover:shadow-indigo-600/20'
                    }`}
                  >
                    {authMode === 'login' ? 'Sign In' : 'Create Account'}
                  </motion.button>
                </div>
              </form>

              <div className="relative my-4">
                <div className="absolute inset-0 flex items-center">
                  <div className={`w-full border-t ${isDarkMode ? 'border-white/5' : 'border-slate-200'}`} />
                </div>
                <div className="relative flex justify-center text-[9px] uppercase tracking-[0.2em] font-extrabold">
                  <span className={`px-4 text-slate-500 leading-none ${isDarkMode ? 'bg-[#0f111e]' : 'bg-white'}`}>
                    Or continue with
                  </span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3.5">
                <button 
                  onClick={handleAuth} 
                  className={`flex items-center justify-center gap-2.5 py-3 border rounded-2xl transition-all cursor-pointer group ${
                    isDarkMode 
                      ? 'bg-white/[0.02] border-white/5 hover:border-white/10 hover:bg-white/[0.04]' 
                      : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <svg className={`w-4 h-4 transition-colors ${isDarkMode ? 'text-slate-400 group-hover:text-white' : 'text-slate-600 group-hover:text-slate-900'}`} viewBox="0 0 24 24" fill="currentColor"><path d="M12.48 10.92v3.28h7.84c-.24 1.84-.908 3.152-1.928 4.176-1.152 1.152-2.736 2.352-5.912 2.352-5.112 0-9.144-4.128-9.144-9.24s4.032-9.24 9.144-9.24c2.8 0 4.944 1.08 6.44 2.4l2.512-2.512c-2.12-2.136-5.008-3.48-8.952-3.48C5.472 0 0 5.376 0 12s5.472 12 12 12c3.576 0 6.264-1.176 8.36-3.344 2.16-2.16 2.84-5.216 2.84-7.632 0-.72-.04-1.296-.144-1.848h-10.584z"/></svg>
                  <span className={`text-xs font-bold transition-colors ${isDarkMode ? 'text-slate-300 group-hover:text-white' : 'text-slate-700'}`}>Google</span>
                </button>
                <button 
                  onClick={handleAuth} 
                  className={`flex items-center justify-center gap-2.5 py-3 border rounded-2xl transition-all cursor-pointer group ${
                    isDarkMode 
                      ? 'bg-white/[0.02] border-white/5 hover:border-white/10 hover:bg-white/[0.04]' 
                      : 'bg-white border-slate-200 hover:border-slate-300 hover:bg-slate-50'
                  }`}
                >
                  <svg className={`w-4 h-4 transition-colors ${isDarkMode ? 'text-slate-400 group-hover:text-white' : 'text-slate-600 group-hover:text-slate-900'}`} viewBox="0 0 24 24" fill="currentColor"><path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/></svg>
                  <span className={`text-xs font-bold transition-colors ${isDarkMode ? 'text-slate-300 group-hover:text-white' : 'text-slate-700'}`}>GitHub</span>
                </button>
              </div>

              <div className="mt-5 text-center">
                <p className="text-xs text-slate-500 font-medium">
                  {authMode === 'login' ? "New to Lumina?" : "Already part of the network?"}
                  <button 
                    onClick={() => setAuthMode(authMode === 'login' ? 'signup' : 'login')}
                    className="ml-1.5 text-indigo-500 font-bold hover:text-indigo-400 transition-colors cursor-pointer"
                  >
                    {authMode === 'login' ? 'Create free account' : 'Log in to vault'}
                  </button>
                </p>
              </div>
            </motion.div>
          </div>
        </div>
      </div>
    );
  }

  const formatCurrency = (amount: number) => {
    return new Intl.NumberFormat('en-US', {
      style: 'currency',
      currency: 'USD',
    }).format(amount);
  };

  const getIcon = (name: string) => {
    switch (name) {
      case 'shopping-bag': return <ShoppingBag className="w-5 h-5" />;
      case 'coffee': return <Coffee className="w-5 h-5" />;
      case 'trending-up': return <TrendingUp className="w-5 h-5" />;
      case 'zap': return <Zap className="w-5 h-5" />;
      case 'globe': return <Globe className="w-5 h-5" />;
      case 'home': return <Home className="w-5 h-5" />;
      default: return <ShoppingBag className="w-5 h-5" />;
    }
  };

  return (
    <div className={`min-h-screen transition-all duration-500 flex flex-col font-sans relative overflow-x-hidden ${isDarkMode ? 'bg-slate-950 text-slate-200' : 'bg-slate-50 text-slate-900 light-theme'}`}>
      <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
        <div className={`absolute top-[-15%] left-[-10%] w-[50%] h-[50%] rounded-full blur-[160px] ${isDarkMode ? 'bg-indigo-600/10' : 'bg-indigo-400/20'}`} />
        <div className={`absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] rounded-full blur-[140px] ${isDarkMode ? 'bg-purple-600/10' : 'bg-indigo-300/10'}`} />
      </div>

      <nav className={`h-20 px-6 md:px-12 flex items-center justify-between relative z-50 border-b transition-all duration-500 ${
        isDarkMode 
          ? 'border-white/[0.08] bg-[#070913]/35 backdrop-blur-2xl shadow-[0_4px_30px_rgba(0,0,0,0.3),inset_0_1px_0_rgba(255,255,255,0.03)]' 
          : 'border-slate-200/50 bg-white/40 backdrop-blur-2xl shadow-[0_8px_32px_rgba(31,38,135,0.04),inset_0_1px_0_rgba(255,255,255,0.7)]'
      }`}>
        <div className="flex items-center gap-3">
          <motion.div 
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            className="w-10 h-10 flex items-center justify-center cursor-pointer"
          >
            <LuminaLogo size={38} />
          </motion.div>
          <span className={`text-sm font-black tracking-[0.25em] uppercase font-display hidden lg:block ${isDarkMode ? 'text-white' : 'text-slate-950'}`}>LUMINA <span className="font-light text-slate-400/80 tracking-[0.15em] ml-1">FINANCE</span></span>
        </div>
        
        <div className="hidden md:flex items-center gap-2 lg:gap-4 text-sm font-medium overflow-x-auto no-scrollbar pb-2">
          <div className="flex items-center gap-2 lg:gap-4 flex-nowrap">
            <NavItem active={activeTab === 'home'} onClick={() => setActiveTab('home')} isDarkMode={isDarkMode}>Dashboard</NavItem>
            <NavItem active={activeTab === 'wallet'} onClick={() => setActiveTab('wallet')} isDarkMode={isDarkMode}>Wallet</NavItem>
            <NavItem active={activeTab === 'payments'} onClick={() => setActiveTab('payments')} isDarkMode={isDarkMode}>Payments</NavItem>
            <NavItem active={activeTab === 'market'} onClick={() => setActiveTab('market')} isDarkMode={isDarkMode}>Market</NavItem>
          </div>
        </div>

        <div className="flex items-center gap-3 md:gap-4">
          {/* Header Search Bar */}
          <div className="relative flex items-center w-32 xs:w-40 sm:w-48 lg:w-64">
            <Search className={`absolute left-3 w-3.5 h-3.5 ${isDarkMode ? 'text-slate-400' : 'text-slate-500'}`} />
            <input 
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search txs..."
              className={`w-full text-[11px] sm:text-xs rounded-xl py-1.5 pl-9 pr-8 transition-all font-medium border focus:outline-none focus:ring-2 focus:ring-indigo-500/50 ${
                isDarkMode 
                  ? 'bg-white/5 border-white/10 hover:bg-white/10 text-white placeholder-slate-400' 
                  : 'bg-white border-black/10 hover:bg-slate-50 text-slate-900 placeholder-slate-500 shadow-sm'
              }`}
            />
            {searchQuery && (
              <button 
                type="button"
                onClick={() => setSearchQuery('')}
                className={`absolute right-2.5 p-0.5 rounded-full transition-colors ${
                  isDarkMode ? 'hover:bg-white/10 text-slate-400 hover:text-white' : 'hover:bg-black/10 text-slate-500 hover:text-slate-950'
                }`}
              >
                <X className="w-3 h-3" />
              </button>
            )}
          </div>

          <button 
            onClick={() => setIsDarkMode(!isDarkMode)}
            className={`p-2 transition-colors cursor-pointer rounded-xl ${isDarkMode ? 'text-slate-400 hover:text-white bg-white/5' : 'text-slate-500 hover:text-slate-900 bg-black/5'}`}
          >
            {isDarkMode ? <Sun className="w-5 h-5" /> : <Moon className="w-5 h-5" />}
          </button>
          <button 
            onClick={() => setShowNotifications(!showNotifications)}
            className={`hidden sm:flex p-2 transition-colors cursor-pointer relative rounded-xl ${isDarkMode ? 'text-slate-400 hover:text-white bg-white/5' : 'text-slate-500 hover:text-slate-900 bg-black/5'}`}
          >
            <Bell className="w-5 h-5" />
            {unreadNotifications > 0 && (
              <span className="absolute top-1 right-1 w-2.5 h-2.5 bg-red-500 rounded-full border-2 border-slate-950" />
            )}
          </button>
          <div className="w-10 h-10 rounded-full border border-white/10 p-0.5 cursor-pointer hover:border-indigo-500 transition-colors" onClick={() => setActiveTab('profile')}>
            <img src={MOCK_USER.avatarUrl} alt="User" className="w-full h-full rounded-full object-cover" />
          </div>
        </div>
      </nav>

      {/* Mobile Nav Bar */}
      <div className={`md:hidden fixed bottom-0 left-0 right-0 z-50 h-20 border-t flex items-center justify-around px-6 backdrop-blur-2xl transition-all duration-500 ${
        isDarkMode 
          ? 'bg-[#070913]/40 border-white/[0.08] shadow-[0_-4px_30px_rgba(0,0,0,0.4),inset_0_1px_0_rgba(255,255,255,0.03)]' 
          : 'bg-white/40 border-slate-200/50 shadow-[0_-8px_32px_rgba(31,38,135,0.04),inset_0_1px_0_rgba(255,255,255,0.7)]'
      }`}>
        <button 
          onClick={() => setActiveTab('home')} 
          className={`relative p-3 rounded-2xl transition-all duration-300 ${activeTab === 'home' ? (isDarkMode ? 'text-indigo-400' : 'text-indigo-600') : 'text-slate-500'}`}
        >
          {activeTab === 'home' && (
            <motion.div layoutId="mobileActiveTab" className={`absolute inset-0 rounded-2xl z-0 border ${isDarkMode ? 'bg-white/[0.06] border-white/10 backdrop-blur-md' : 'bg-white/70 border-white/60 backdrop-blur-md'}`} />
          )}
          <Home className="w-6 h-6 relative z-10" />
        </button>

        <button 
          onClick={() => setActiveTab('wallet')} 
          className={`relative p-3 rounded-2xl transition-all duration-300 ${activeTab === 'wallet' ? (isDarkMode ? 'text-indigo-400' : 'text-indigo-600') : 'text-slate-500'}`}
        >
          {activeTab === 'wallet' && (
            <motion.div layoutId="mobileActiveTab" className={`absolute inset-0 rounded-2xl z-0 border ${isDarkMode ? 'bg-white/[0.06] border-white/10 backdrop-blur-md' : 'bg-white/70 border-white/60 backdrop-blur-md'}`} />
          )}
          <Wallet className="w-6 h-6 relative z-10" />
        </button>

        <button 
          onClick={() => setActiveTab('payments')} 
          className={`relative p-3 rounded-2xl transition-all duration-300 ${activeTab === 'payments' ? (isDarkMode ? 'text-indigo-400' : 'text-indigo-600') : 'text-slate-500'}`}
        >
          {activeTab === 'payments' && (
            <motion.div layoutId="mobileActiveTab" className={`absolute inset-0 rounded-2xl z-0 border ${isDarkMode ? 'bg-white/[0.06] border-white/10 backdrop-blur-md' : 'bg-white/70 border-white/60 backdrop-blur-md'}`} />
          )}
          <Repeat className="w-6 h-6 relative z-10" />
        </button>

        <button 
          onClick={() => setActiveTab('market')} 
          className={`relative p-3 rounded-2xl transition-all duration-300 ${activeTab === 'market' ? (isDarkMode ? 'text-indigo-400' : 'text-indigo-600') : 'text-slate-500'}`}
        >
          {activeTab === 'market' && (
            <motion.div layoutId="mobileActiveTab" className={`absolute inset-0 rounded-2xl z-0 border ${isDarkMode ? 'bg-white/[0.06] border-white/10 backdrop-blur-md' : 'bg-white/70 border-white/60 backdrop-blur-md'}`} />
          )}
          <Globe className="w-6 h-6 relative z-10" />
        </button>
      </div>

      {/* Notifications Drawer */}
      <AnimatePresence>
        {showNotifications && (
          <>
            <motion.div 
              initial={{ opacity: 0 }} 
              animate={{ opacity: 1 }} 
              exit={{ opacity: 0 }} 
              onClick={() => setShowNotifications(false)}
              className="fixed inset-0 bg-slate-950/40 backdrop-blur-sm z-[60]" 
            />
            <motion.div initial={{ opacity: 0, scale: 0.95, y: 30 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9, y: 20 }} className={`relative w-full max-w-sm glass z-[70] p-8 border shadow-2xl overflow-y-auto rounded-[3rem] ${isDarkMode ? 'border-white/10' : 'border-black/10'}`}>
              <div className="flex justify-between items-center mb-10">
                <h3 className={`text-xl font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Alerts</h3>
                <button onClick={() => setShowNotifications(false)} className={`p-2 rounded-xl transition-colors cursor-pointer ${isDarkMode ? 'hover:bg-white/5 text-slate-400' : 'hover:bg-black/5 text-slate-500'}`}><X className="w-5 h-5" /></button>
              </div>
              <div className="space-y-6">
                {[
                  { time: '2m ago', title: 'Payment Received', body: 'Salary deposit of $4,500 is now available.', type: 'success' },
                  { time: '1h ago', title: 'New Device Login', body: 'A new login was detected from London, UK.', type: 'warning' },
                  { time: '3h ago', title: 'Subscription Auto-Pay', body: 'Netflix subscription was paid successfully.', type: 'info' }
                ].map((note, idx) => (
                  <div key={idx} className="group cursor-pointer">
                    <div className="flex justify-between items-start mb-1">
                      <p className="text-[10px] font-bold text-indigo-400 uppercase tracking-widest">{note.title}</p>
                      <span className="text-[10px] text-slate-500">{note.time}</span>
                    </div>
                    <p className="text-xs text-slate-300 leading-relaxed group-hover:text-white transition-colors">{note.body}</p>
                    <div className={`h-px w-full mt-4 ${isDarkMode ? 'bg-white/5' : 'bg-black/5'}`} />
                  </div>
                ))}
              </div>
            </motion.div>
          </>
        )}
      </AnimatePresence>

      <main className="flex-1 w-full max-w-7xl mx-auto px-6 py-8 relative z-10">
        <AnimatePresence mode="wait">
          {activeTab === 'home' && (
            <DashboardTabContent 
              key="dashboard-tab"
              isDarkMode={isDarkMode}
              formatCurrency={formatCurrency}
              setShowTransferModal={setShowTransferModal}
              setShowHistoryModal={setShowHistoryModal}
              isCardFlipped={isCardFlipped}
              setIsCardFlipped={setIsCardFlipped}
              transactions={filteredTransactions}
              getIcon={getIcon}
              handleAction={handleAction}
              setSelectedReceiptTx={setSelectedReceiptTx}
              setShowReceiptModal={setShowReceiptModal}
            />
          )}

          {activeTab === 'wallet' && (
            <WalletTabContent 
              key="wallet-tab"
              isDarkMode={isDarkMode}
              selectedWalletCard={selectedWalletCard}
              setSelectedWalletCard={setSelectedWalletCard}
              handleAction={handleAction}
            />
          )}

          {activeTab === 'payments' && (
            <PaymentsTabContent 
              key="payments-tab"
              isDarkMode={isDarkMode}
              recurringPayments={recurringPayments}
              setShowRecurringModal={setShowRecurringModal}
              setRecurringPayments={setRecurringPayments}
              getIcon={getIcon}
              formatCurrency={formatCurrency}
            />
          )}

          {activeTab === 'market' && (
            <MarketTabContent 
              key="market-tab"
              isDarkMode={isDarkMode}
              ratesLoading={ratesLoading}
              exchangeRates={exchangeRates}
              fetchRates={fetchRates}
              convertAmount={convertAmount}
              setConvertAmount={setConvertAmount}
              fromCurrency={fromCurrency}
              setFromCurrency={setFromCurrency}
              toCurrency={toCurrency}
              setToCurrency={setToCurrency}
            />
          )}

          {activeTab === 'stats' && (
            <StatsTabContent key="stats-tab" isDarkMode={isDarkMode} />
          )}

          {activeTab === 'profile' && (
             <ProfileTabContent 
              key="profile-tab"
              isDarkMode={isDarkMode}
              setIsLoggedIn={setIsLoggedIn}
             />
          )}
        </AnimatePresence>
      </main>

      <AnimatePresence>
        {showTransferModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowTransferModal(false)} className="absolute inset-0 bg-slate-950/90 backdrop-blur-md" />
            <motion.div initial={{ opacity: 0, scale: 0.95, y: 30 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9, y: 20 }} className="relative w-full max-w-lg glass p-10 rounded-[3rem] border-white/10 shadow-2xl">
              <div className="flex justify-between items-center mb-10">
                <h3 className="text-3xl font-bold text-white">Fast Move</h3>
                <button onClick={() => setShowTransferModal(false)} className="p-3 bg-white/5 rounded-2xl text-slate-500 hover:text-white cursor-pointer"><X className="w-6 h-6"/></button>
              </div>
              <div className="space-y-8">
                <div>
                  <label className="text-[10px] uppercase font-bold text-slate-500 block mb-3 tracking-widest">Recipient</label>
                  <input className="w-full bg-white/5 border border-white/10 rounded-[1.5rem] py-5 px-6 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all font-bold text-white" placeholder="Username or email" />
                </div>
                <div>
                  <label className="text-[10px] uppercase font-bold text-slate-500 block mb-3 tracking-widest">Amount</label>
                  <div className="bg-white/5 border border-white/10 rounded-[1.5rem] p-10 text-center">
                    <input className="bg-transparent text-5xl font-bold text-white w-48 text-center focus:outline-none placeholder-slate-800" placeholder="0.00" type="number" />
                  </div>
                </div>
                <button className="w-full py-6 bg-indigo-600 text-white rounded-[1.5rem] font-bold shadow-xl shadow-indigo-600/30 transition-all text-lg cursor-pointer" onClick={() => setShowTransferModal(false)}>Confirm</button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {showRecurringModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowRecurringModal(false)} className="absolute inset-0 bg-slate-950/90 backdrop-blur-md" />
            <motion.div initial={{ opacity: 0, scale: 0.95, y: 30 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9, y: 20 }} className="relative w-full max-w-xl glass p-10 rounded-[3rem] border-white/10 shadow-2xl">
              <div className="flex justify-between items-center mb-8">
                <h3 className="text-3xl font-bold text-white">Setup Automation</h3>
                <button onClick={() => setShowRecurringModal(false)} className="p-3 bg-white/5 rounded-2xl text-slate-500 hover:text-white cursor-pointer"><X className="w-6 h-6"/></button>
              </div>
              
              <div className="space-y-6">
                <div>
                  <label className="text-[10px] uppercase font-bold text-slate-500 block mb-3 tracking-widest">Payee / Subscription</label>
                  <input className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 px-6 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all font-bold text-white" placeholder="e.g. Netflix, Rent, Electricity" />
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="text-[10px] uppercase font-bold text-slate-500 block mb-3 tracking-widest">Amount</label>
                    <div className="relative">
                      <input className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-10 pr-6 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all font-bold text-white" placeholder="0.00" type="number" />
                      <span className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500 font-bold">$</span>
                    </div>
                  </div>
                  <div>
                    <label className="text-[10px] uppercase font-bold text-slate-500 block mb-3 tracking-widest">Frequency</label>
                    <select className="w-full bg-[#13171C] border border-white/10 rounded-2xl py-4 px-6 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all font-bold text-white appearance-none cursor-pointer">
                      <option>Weekly</option>
                      <option selected>Monthly</option>
                      <option>Yearly</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-[10px] uppercase font-bold text-slate-500 block mb-3 tracking-widest">First Payment Date</label>
                  <div className="relative">
                    <Calendar className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                    <input type="date" className="w-full bg-white/5 border border-white/10 rounded-2xl py-4 pl-14 pr-6 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all font-bold text-white" />
                  </div>
                </div>

                <div className="p-6 bg-indigo-600/10 rounded-[1.5rem] border border-indigo-500/20">
                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center shrink-0">
                      <ShieldCheck className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className="text-xs font-bold text-white mb-1">Guaranteed Delivery</p>
                      <p className="text-[10px] text-slate-400 leading-relaxed">Funds will be locked 24h prior to the billing date to ensure seamless execution. No overdraft fees guaranteed.</p>
                    </div>
                  </div>
                </div>

                <div className="flex gap-4 pt-4">
                  <button className="flex-1 py-5 bg-white/5 text-white rounded-2xl font-bold hover:bg-white/10 transition-all cursor-pointer" onClick={() => setShowRecurringModal(false)}>Cancel</button>
                  <button className="flex-[2] py-5 bg-indigo-600 text-white rounded-2xl font-bold shadow-xl shadow-indigo-600/30 transition-all cursor-pointer" onClick={() => {
                    setShowRecurringModal(false);
                    // In a real app we'd add it to state here
                  }}>Enable Automation</button>
                </div>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Toast Notifications */}
      <div className="fixed bottom-8 left-8 z-[200] flex flex-col gap-3 pointer-events-none">
        <AnimatePresence>
          {toasts.map(toast => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, x: -40, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8, x: -20 }}
              className={`pointer-events-auto p-5 rounded-2xl glass border shadow-2xl flex items-center gap-4 min-w-[320px] ${
                toast.type === 'warning' 
                  ? (isDarkMode ? 'border-amber-500/30' : 'border-amber-500/50') 
                  : (isDarkMode ? 'border-indigo-500/30' : 'border-indigo-500/50')
              }`}
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                toast.type === 'warning' 
                  ? 'bg-amber-500/20 text-amber-500' 
                  : 'bg-indigo-500/20 text-indigo-500'
              }`}>
                {toast.type === 'warning' ? <TrendingUp className="w-5 h-5" /> : <Bell className="w-5 h-5" />}
              </div>
              <div>
                <p className={`text-[10px] uppercase font-bold tracking-widest mb-0.5 ${isDarkMode ? 'text-slate-500' : 'text-slate-400'}`}>
                  {toast.type === 'warning' ? 'Market Alert' : 'System Notification'}
                </p>
                <p className={`text-xs font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>{toast.message}</p>
              </div>
              <button 
                onClick={() => setToasts(prev => prev.filter(t => t.id !== toast.id))}
                className="ml-auto p-1.5 hover:bg-white/5 rounded-lg transition-colors cursor-pointer text-slate-500"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      {/* Transfer Modal */}
      <AnimatePresence>
        {showTransferModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowTransferModal(false)} className="absolute inset-0 bg-slate-950/90 backdrop-blur-md" />
            <motion.div initial={{ opacity: 0, scale: 0.95, y: 30 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9, y: 20 }} className={`relative w-full max-w-lg glass p-10 rounded-[3rem] border shadow-2xl ${isDarkMode ? 'border-white/10' : 'border-black/10'}`}>
              <div className="flex justify-between items-center mb-10">
                <h3 className={`text-3xl font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Fast Move</h3>
                <button onClick={() => setShowTransferModal(false)} className="p-3 bg-white/5 rounded-2xl text-slate-500 hover:text-white cursor-pointer transition-colors"><X className="w-6 h-6"/></button>
              </div>
              <div className="space-y-8">
                <div>
                  <label className="text-[10px] uppercase font-bold text-slate-500 block mb-3 tracking-widest">Recipient</label>
                  <input className={`w-full border rounded-[1.5rem] py-5 px-6 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all font-bold ${isDarkMode ? 'bg-white/5 border-white/10 text-white' : 'bg-black/5 border-black/10 text-slate-900 font-bold'}`} placeholder="Username or email" />
                </div>
                <div>
                  <label className="text-[10px] uppercase font-bold text-slate-500 block mb-3 tracking-widest">Amount</label>
                  <div className={`border rounded-[1.5rem] p-10 text-center ${isDarkMode ? 'bg-white/5 border-white/10' : 'bg-black/5 border-black/10'}`}>
                    <input className={`bg-transparent text-5xl font-bold w-full text-center focus:outline-none placeholder-slate-800 ${isDarkMode ? 'text-white' : 'text-slate-900'}`} placeholder="0.00" type="number" />
                  </div>
                </div>
                <button className="w-full py-6 bg-indigo-600 text-white rounded-[1.5rem] font-bold shadow-xl shadow-indigo-600/30 transition-all text-lg cursor-pointer hover:bg-indigo-700 active:scale-95" onClick={() => setShowTransferModal(false)}>Confirm Transfer</button>
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* History Modal */}
      <AnimatePresence>
        {showHistoryModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowHistoryModal(false)} className="absolute inset-0 bg-slate-950/90 backdrop-blur-md" />
            <motion.div initial={{ opacity: 0, scale: 0.95, y: 30 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9, y: 20 }} className={`relative w-full max-w-2xl glass p-10 rounded-[3rem] border shadow-2xl max-h-[85vh] overflow-hidden flex flex-col ${isDarkMode ? 'border-white/10' : 'border-black/10'}`}>
              <div className="flex justify-between items-center mb-8 shrink-0">
                <h3 className={`text-3xl font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Full History</h3>
                <button onClick={() => setShowHistoryModal(false)} className="p-3 bg-white/5 rounded-2xl text-slate-500 hover:text-white cursor-pointer transition-colors"><X className="w-6 h-6"/></button>
              </div>
              <div className="overflow-y-auto pr-4 space-y-4 no-scrollbar">
                {filteredTransactions.length > 0 ? filteredTransactions.map(tx => (
                  <div key={tx.id} onClick={() => { setSelectedReceiptTx(tx); setShowReceiptModal(true); }}>
                    <TransactionItem 
                      tx={tx} 
                      isDarkMode={isDarkMode} 
                      getIcon={getIcon} 
                      formatCurrency={formatCurrency} 
                      handleRecategorize={handleRecategorize} 
                      CATEGORIES={CATEGORIES} 
                    />
                  </div>
                )) : (
                  <EmptyState 
                    icon={History} 
                    title={searchQuery ? "No Matches" : "Empty History"} 
                    description={searchQuery ? "No transactions match your search filter." : "Transactions you make will appear here."} 
                    isDarkMode={isDarkMode} 
                  />
                )}
              </div>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Receipt Modal */}
      <AnimatePresence>
        {showReceiptModal && selectedReceiptTx && (
          <ReceiptModal 
            tx={selectedReceiptTx} 
            isDarkMode={isDarkMode} 
            formatCurrency={formatCurrency} 
            onClose={() => setShowReceiptModal(false)} 
          />
        )}
      </AnimatePresence>

      {/* Automation Modal */}
      <AnimatePresence>
        {showRecurringModal && (
          <div className="fixed inset-0 z-[100] flex items-center justify-center p-6">
            <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} exit={{ opacity: 0 }} onClick={() => setShowRecurringModal(false)} className="absolute inset-0 bg-slate-950/90 backdrop-blur-md" />
            <motion.div initial={{ opacity: 0, scale: 0.95, y: 30 }} animate={{ opacity: 1, scale: 1, y: 0 }} exit={{ opacity: 0, scale: 0.9, y: 20 }} className={`relative w-full max-w-xl glass p-10 rounded-[3rem] border shadow-2xl ${isDarkMode ? 'border-white/10' : 'border-black/10'}`}>
              <div className="flex justify-between items-center mb-8">
                <h3 className={`text-3xl font-bold ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Setup Automation</h3>
                <button onClick={() => setShowRecurringModal(false)} className="p-3 bg-white/5 rounded-2xl text-slate-500 hover:text-white cursor-pointer transition-colors"><X className="w-6 h-6"/></button>
              </div>
              
              <form onSubmit={handleCreateAutomation} className="space-y-6">
                <div>
                  <label className="text-[10px] uppercase font-bold text-slate-500 block mb-3 tracking-widest">Payee / Subscription</label>
                  <input required className={`w-full border rounded-2xl py-4 px-6 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all font-bold ${isDarkMode ? 'bg-white/5 border-white/10 text-white' : 'bg-black/5 border-black/10 text-slate-900 font-bold'}`} placeholder="e.g. Netflix, Rent, Electricity" />
                </div>

                <div className="grid grid-cols-2 gap-6">
                  <div>
                    <label className="text-[10px] uppercase font-bold text-slate-500 block mb-3 tracking-widest">Amount</label>
                    <div className="relative">
                      <input required className={`w-full border rounded-2xl py-4 pl-10 pr-6 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all font-bold ${isDarkMode ? 'bg-white/5 border-white/10 text-white' : 'bg-black/5 border-black/10 text-slate-900 font-bold'}`} placeholder="0.00" type="number" />
                      <span className="absolute left-5 top-1/2 -translate-y-1/2 text-slate-500 font-bold">$</span>
                    </div>
                  </div>
                  <div>
                    <label className="text-[10px] uppercase font-bold text-slate-500 block mb-3 tracking-widest">Frequency</label>
                    <select className={`w-full border rounded-2xl py-4 px-6 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all font-bold appearance-none cursor-pointer ${isDarkMode ? 'bg-[#13171C] border-white/10 text-white' : 'bg-slate-100 border-black/10 text-slate-900 font-bold'}`}>
                      <option>Weekly</option>
                      <option value="monthly">Monthly</option>
                      <option>Yearly</option>
                    </select>
                  </div>
                </div>

                <div>
                  <label className="text-[10px] uppercase font-bold text-slate-500 block mb-3 tracking-widest">First Payment Date</label>
                  <div className="relative">
                    <Calendar className="absolute left-5 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-500" />
                    <input required type="date" className={`w-full border rounded-2xl py-4 pl-14 pr-6 text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500/50 transition-all font-bold ${isDarkMode ? 'bg-white/5 border-white/10 text-white' : 'bg-black/5 border-black/10 text-slate-900 font-bold'}`} />
                  </div>
                </div>

                <div className={`p-6 rounded-[1.5rem] border ${isDarkMode ? 'bg-indigo-600/10 border-indigo-500/20' : 'bg-indigo-50 border-indigo-200'}`}>
                  <div className="flex gap-4">
                    <div className="w-10 h-10 rounded-xl bg-indigo-600 flex items-center justify-center shrink-0 shadow-lg shadow-indigo-600/20">
                      <ShieldCheck className="w-6 h-6 text-white" />
                    </div>
                    <div>
                      <p className={`text-xs font-bold mb-1 ${isDarkMode ? 'text-white' : 'text-slate-900'}`}>Guaranteed Delivery</p>
                      <p className="text-[10px] text-slate-500 leading-relaxed capitalize tracking-wide">Funds locked 24h prior to billing. Zero-Overdraft Guarantee enabled.</p>
                    </div>
                  </div>
                </div>

                <div className="flex gap-4 pt-4">
                  <button type="button" className={`flex-1 py-5 rounded-2xl font-bold transition-all cursor-pointer ${isDarkMode ? 'bg-white/5 text-white hover:bg-white/10' : 'bg-black/5 text-slate-900 hover:bg-black/10'}`} onClick={() => setShowRecurringModal(false)}>Cancel</button>
                  <button type="submit" className="flex-[2] py-5 bg-indigo-600 text-white rounded-2xl font-bold shadow-xl shadow-indigo-600/30 transition-all cursor-pointer hover:bg-indigo-700 active:scale-95">Enable Automation</button>
                </div>
              </form>
            </motion.div>
          </div>
        )}
      </AnimatePresence>

      {/* Toast Notifications */}
      <div className="fixed bottom-8 left-8 z-[200] flex flex-col gap-3 pointer-events-none font-sans">
        <AnimatePresence>
          {toasts.map(toast => (
            <motion.div
              key={toast.id}
              initial={{ opacity: 0, x: -40, scale: 0.9 }}
              animate={{ opacity: 1, x: 0, scale: 1 }}
              exit={{ opacity: 0, scale: 0.8, x: -20 }}
              className={`pointer-events-auto p-5 rounded-2xl glass border shadow-2xl flex items-center gap-4 min-w-[320px] ${
                toast.type === 'warning' 
                  ? (isDarkMode ? 'border-amber-500/30 bg-amber-500/5' : 'border-amber-500/50 bg-white shadow-lg') 
                  : (isDarkMode ? 'border-indigo-500/30 bg-indigo-500/5' : 'border-indigo-500/50 bg-white shadow-lg')
              }`}
            >
              <div className={`w-10 h-10 rounded-xl flex items-center justify-center shrink-0 ${
                toast.type === 'warning' 
                  ? 'bg-amber-500/20 text-amber-500' 
                  : 'bg-indigo-500/20 text-indigo-500'
              }`}>
                {toast.type === 'warning' ? <TrendingUp className="w-5 h-5" /> : <Bell className="w-5 h-5" />}
              </div>
              <div>
                <p className={`text-[10px] uppercase font-bold tracking-widest mb-0.5 ${isDarkMode ? 'text-slate-500' : 'text-slate-400 font-bold'}`}>
                  {toast.type === 'warning' ? 'Market Alert' : 'System Notification'}
                </p>
                <p className={`text-xs font-bold ${isDarkMode ? 'text-white' : 'text-slate-900 border-shaded'}`}>{toast.message}</p>
              </div>
              <button 
                onClick={() => setToasts(prev => prev.filter(t => t.id !== toast.id))}
                className="ml-auto p-1.5 hover:bg-slate-500/10 rounded-lg transition-colors cursor-pointer text-slate-500"
              >
                <X className="w-4 h-4" />
              </button>
            </motion.div>
          ))}
        </AnimatePresence>
      </div>

      <style>{`
        .no-scrollbar::-webkit-scrollbar { display: none; }
        .no-scrollbar { -ms-overflow-style: none; scrollbar-width: none; }
        .perspective-1000 { perspective: 1000px; }
        .preserve-3d { transform-style: preserve-3d; }
        .backface-hidden { backface-visibility: hidden; }
        .rotate-y-180 { transform: rotateY(180deg); }
        .shaded-border { box-shadow: inset 0 1px 1px rgba(255, 255, 255, 0.1), 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06); }
        .animate-spin-slow { animation: spin 8s linear infinite; }
        @keyframes spin { from { transform: rotate(0deg); } to { transform: rotate(360deg); } }
      `}</style>
    </div>
  );
}
