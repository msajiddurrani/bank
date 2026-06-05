/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

export interface Transaction {
  id: string;
  title: string;
  category: string;
  amount: number;
  date: string;
  type: 'incoming' | 'outgoing';
  iconName: string;
}

export interface User {
  name: string;
  avatarUrl: string;
  balance: number;
  currency: string;
}

export interface CreditCard {
  id: string;
  cardNumber: string;
  expiryDate: string;
  cardHolder: string;
  cardType: 'visa' | 'mastercard';
  color: string;
}

export interface Investment {
  id: string;
  name: string;
  symbol: string;
  amount: number;
  change: number;
  trend: 'up' | 'down';
}

export interface SavingsGoal {
  id: string;
  title: string;
  targetAmount: number;
  currentAmount: number;
  icon: string;
  color: string;
}

export interface MonthlyStat {
  name: string;
  income: number;
  expense: number;
  prevIncome?: number;
}

export interface ExchangeRate {
  code: string;
  name: string;
  rate: number;
  flag?: string;
  history?: { date: string, rate: number }[];
}

export interface RecurringPayment {
  id: string;
  title: string;
  amount: number;
  frequency: 'monthly' | 'weekly' | 'yearly';
  nextDate: string;
  category: string;
  status: 'active' | 'paused';
  iconName: string;
}
