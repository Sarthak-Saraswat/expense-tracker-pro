import { Expense, Category, SpendingAnalytics } from '../types';
import { format, startOfMonth, endOfMonth, subMonths } from 'date-fns';

export function calculateSpendingAnalytics(
  expenses: Expense[],
  categories: Category[]
): SpendingAnalytics {
  const now = new Date();
  const totalSpent = expenses.reduce((sum, expense) => sum + expense.amount, 0);

  // Category breakdown
  const categoryBreakdown: Record<string, number> = {};
  expenses.forEach(expense => {
    categoryBreakdown[expense.categoryId] = 
      (categoryBreakdown[expense.categoryId] || 0) + expense.amount;
  });

  // Monthly trend for last 6 months
  const monthlyTrend = [];
  for (let i = 5; i >= 0; i--) {
    const monthStart = startOfMonth(subMonths(now, i));
    const monthEnd = endOfMonth(subMonths(now, i));
    
    const monthExpenses = expenses.filter(expense => {
      const expenseDate = new Date(expense.date);
      return expenseDate >= monthStart && expenseDate <= monthEnd;
    });
    
    const monthTotal = monthExpenses.reduce((sum, expense) => sum + expense.amount, 0);
    
    monthlyTrend.push({
      month: format(monthStart, 'MMM yyyy'),
      amount: monthTotal,
    });
  }

  // Average daily spending (last 30 days)
  const thirtyDaysAgo = subMonths(now, 1);
  const recentExpenses = expenses.filter(expense => 
    new Date(expense.date) >= thirtyDaysAgo
  );
  const averageDaily = recentExpenses.reduce((sum, expense) => sum + expense.amount, 0) / 30;

  // Top categories
  const topCategories = Object.entries(categoryBreakdown)
    .map(([categoryId, amount]) => ({
      categoryId,
      amount,
      percentage: (amount / totalSpent) * 100,
    }))
    .sort((a, b) => b.amount - a.amount)
    .slice(0, 5);

  return {
    totalSpent,
    categoryBreakdown,
    monthlyTrend,
    averageDaily,
    topCategories,
  };
}

// Legacy function for backward compatibility - now uses currency context
export function formatCurrency(amount: number): string {
  return new Intl.NumberFormat('en-US', {
    style: 'currency',
    currency: 'USD',
  }).format(amount);
}

export function formatDate(date: string): string {
  return format(new Date(date), 'MMM d, yyyy');
}

export function formatDateShort(date: string): string {
  return format(new Date(date), 'MMM d');
}