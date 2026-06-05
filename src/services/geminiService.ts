/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Transaction, Investment, SavingsGoal } from '../types';

export interface FinancialAdvice {
  summary: string;
  recommendations: {
    title: string;
    description: string;
    impact: 'high' | 'medium' | 'low';
    category: 'savings' | 'investment' | 'spending';
  }[];
  insights: string[];
}

export async function getFinancialAdvice(
  balance: number,
  transactions: Transaction[],
  investments: Investment[],
  goals: SavingsGoal[]
): Promise<FinancialAdvice> {
  // Simulate minor processing delay for premium UX
  await new Promise((resolve) => setTimeout(resolve, 600));

  // --- 1. Compute Analytics from Real Data ---
  const expenses = transactions.filter(t => t.type === 'outgoing');
  const incomes = transactions.filter(t => t.type === 'incoming');

  const totalExpense = expenses.reduce((sum, t) => sum + t.amount, 0);
  const totalIncome = incomes.reduce((sum, t) => sum + t.amount, 0);

  // Group expenses by category
  const categoryExpenses: { [key: string]: number } = {};
  expenses.forEach(t => {
    categoryExpenses[t.category] = (categoryExpenses[t.category] || 0) + t.amount;
  });

  // Identify highest expense category
  let maxExpenseCategory = 'none';
  let maxExpenseAmount = 0;
  Object.entries(categoryExpenses).forEach(([category, amount]) => {
    if (amount > maxExpenseAmount) {
      maxExpenseAmount = amount;
      maxExpenseCategory = category;
    }
  });

  // Calculate discretionary spending (e.g. food, entertainment, shopping)
  const discretionaryCategories = ['dining', 'entertainment', 'shopping', 'leisure', 'food'];
  const discretionarySum = expenses
    .filter(t => discretionaryCategories.includes(t.category.toLowerCase()))
    .reduce((sum, t) => sum + t.amount, 0);

  // --- 2. Generate Intelligent Dynamic Advice ---
  const recommendations: FinancialAdvice['recommendations'] = [];
  const insights: string[] = [];

  // Insight 1: Net cashflow
  const netCashflow = totalIncome - totalExpense;
  if (netCashflow > 0) {
    insights.push(`Positive Cashflow: You saved $${netCashflow.toFixed(2)} based on your recent transactions.`);
  } else if (netCashflow < 0) {
    insights.push(`Budget Warning: Outflows exceed inflows by $${Math.abs(netCashflow).toFixed(2)} recently.`);
  } else {
    insights.push(`Balanced Budget: Recent income matches expenses closely.`);
  }

  // Insight 2: High expense category highlight
  if (maxExpenseAmount > 0) {
    insights.push(`Top Expense: "${maxExpenseCategory.charAt(0).toUpperCase() + maxExpenseCategory.slice(1)}" accounts for your largest outlay ($${maxExpenseAmount.toFixed(2)}).`);
  }

  // Recommendation A: Discretionary/Shopping
  if (discretionarySum > totalIncome * 0.15 || discretionarySum > 400) {
    recommendations.push({
      title: "Optimize Leisure & Discretionary Expense",
      description: `You allocated $${discretionarySum.toFixed(2)} towards leisure, dining, or shopping. Optimizing these outlays by 15% would secure an extra $${(discretionarySum * 0.15).toFixed(2)} monthly for your savings goals.`,
      impact: discretionarySum > 800 ? 'high' : 'medium',
      category: 'spending'
    });
  } else {
    recommendations.push({
      title: "Smart Budget Allocation",
      description: "Discretionary spending is well within stable boundaries (under 15% of cache). Continue utilizing limit limits to guard surplus cash.",
      impact: "low",
      category: "spending"
    });
  }

  // Recommendation B: Emergency fund vs current balance status
  if (balance < 1500) {
    recommendations.push({
      title: "Consolidate Emergency Cushion",
      description: `Your balance is currently $${balance.toLocaleString()}. Prioritize building a mini emergency stash of at least $1,500 to buffer against unexpected bills.`,
      impact: "high",
      category: "savings"
    });
  } else if (balance > 10000) {
    recommendations.push({
      title: "Optimize Surplus Capital",
      description: `With a healthy liquid balance of $${balance.toLocaleString()}, you have surplus cash sitting idle. Consider shifting $2,000 to low-risk interest instruments or starting a routine investment.`,
      impact: "medium",
      category: "savings"
    });
  } else {
    recommendations.push({
      title: "Automate Monthly Savings Transfer",
      description: "Maintain your financial stability by automating a small recurring allocation (e.g. $75/month) directly from payroll to your high-interest account.",
      impact: "medium",
      category: "savings"
    });
  }

  // Recommendation C: Savings goals check
  const strugglingGoal = goals.find(g => (g.currentAmount / g.targetAmount) < 0.40);
  const leadingGoal = goals.find(g => (g.currentAmount / g.targetAmount) >= 0.75 && g.currentAmount < g.targetAmount);

  if (strugglingGoal) {
    recommendations.push({
      title: `Accelerate "${strugglingGoal.title}" Goal`,
      description: `Your goal "${strugglingGoal.title}" is currently at ${(strugglingGoal.currentAmount / strugglingGoal.targetAmount * 100).toFixed(0)}% completion. Consider applying extra cashflow from optimized spending to fuel this.`,
      impact: "medium",
      category: "savings"
    });
  } else if (leadingGoal) {
    recommendations.push({
      title: `Complete "${leadingGoal.title}" Milestone`,
      description: `You are extremely close (${(leadingGoal.currentAmount / leadingGoal.targetAmount * 100).toFixed(0)}%) to hitting your objective for "${leadingGoal.title}"! Consider a one-time booster to celebrate this milestone.`,
      impact: "high",
      category: "savings"
    });
  }

  // Recommendation D: Investments check
  const totalInvestmentValue = investments.reduce((sum, inv) => sum + inv.amount, 0);
  if (totalInvestmentValue === 0) {
    recommendations.push({
      title: "Initialize Structured Investing",
      description: "Investing is the core of compounding. Start small with fractional shares or broad market index funds to build a wealth-generating portfolio.",
      impact: "high",
      category: "investment"
    });
  } else {
    const decliningAsset = investments.find(inv => inv.trend === 'down' || inv.change < 0);
    const stellarAsset = investments.find(inv => inv.trend === 'up' && inv.change > 10);

    if (stellarAsset) {
      recommendations.push({
        title: `Portfolio Rebalancing Opportunity`,
        description: `Your holding in ${stellarAsset.name} has gained ${stellarAsset.change}% recently. Rebalancing a tiny portion of capital into stable index assets helps lock in volatile gains.`,
        impact: "low",
        category: "investment"
      });
      insights.push(`Performance: ${stellarAsset.name} portfolio is demonstrating excellent market momentum.`);
    }

    if (decliningAsset) {
      recommendations.push({
        title: `Averaging Down ${decliningAsset.name}`,
        description: `Your position in ${decliningAsset.name} is down ${decliningAsset.change}% recently. If long-term thesis stands strong, periodic buy-in lowering cost average could be favorable.`,
        impact: "medium",
        category: "investment"
      });
    }
  }

  // Insight 3: General financial intelligence tip
  insights.push("Regular reviews: Auditing transaction history weekly keeps financial awareness optimal.");

  // General Summary paragraph generator
  let summary = `Your portfolio shows a cash position of $${balance.toLocaleString()} with a cumulative investment pool value of $${totalInvestmentValue.toLocaleString()}. `;
  if (netCashflow > 0) {
    summary += `With local cash reserves ticking upwards, you have established a healthy financial trajectory. Focus on routing your surplus to finish high-priority savings targets.`;
  } else {
    summary += `Due to higher discretionary bills recently, your cash inflows are tight this period. Focus on minor category constraints to restore a positive dynamic.`;
  }

  return {
    summary,
    recommendations: recommendations.slice(0, 3), // Return best 3 recommendations
    insights
  };
}
