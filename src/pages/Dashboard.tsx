import React from 'react';
import { TrendingUp, TrendingDown, DollarSign, Calendar } from 'lucide-react';
import { useExpense } from '../contexts/ExpenseContext';
import { useCurrency } from '../contexts/CurrencyContext';
import { calculateSpendingAnalytics } from '../utils/analytics';
import { StatsCard } from '../components/Dashboard/StatsCard';
import { ExpenseChart } from '../components/Dashboard/ExpenseChart';
import { CategoryBreakdown } from '../components/Dashboard/CategoryBreakdown';
import { RecentExpenses } from '../components/Dashboard/RecentExpenses';

export function Dashboard() {
  const { expenses, categories } = useExpense();
  const { convertAmount, formatCurrency } = useCurrency();
  const analytics = calculateSpendingAnalytics(expenses, categories);

  const thisMonth = new Date().getMonth();
  const lastMonth = thisMonth === 0 ? 11 : thisMonth - 1;
  
  const thisMonthExpenses = expenses.filter(expense => 
    new Date(expense.date).getMonth() === thisMonth
  );
  const lastMonthExpenses = expenses.filter(expense => 
    new Date(expense.date).getMonth() === lastMonth
  );

  const thisMonthTotal = thisMonthExpenses.reduce((sum, expense) => sum + expense.amount, 0);
  const lastMonthTotal = lastMonthExpenses.reduce((sum, expense) => sum + expense.amount, 0);
  const monthlyChange = lastMonthTotal > 0 
    ? ((thisMonthTotal - lastMonthTotal) / lastMonthTotal * 100).toFixed(1)
    : '0';

  return (
    <div className="space-y-6">
      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <StatsCard
          title="Total Spent"
          value={analytics.totalSpent}
          change="All time"
          changeType="neutral"
          icon={DollarSign}
          color="bg-blue-500"
        />
        <StatsCard
          title="This Month"
          value={thisMonthTotal}
          change={`${monthlyChange}% vs last month`}
          changeType={parseFloat(monthlyChange) > 0 ? 'increase' : 'decrease'}
          icon={Calendar}
          color="bg-green-500"
        />
        <StatsCard
          title="Daily Average"
          value={analytics.averageDaily}
          change="Last 30 days"
          changeType="neutral"
          icon={TrendingUp}
          color="bg-purple-500"
        />
        <StatsCard
          title="Categories"
          value={categories.length}
          change={`${analytics.topCategories.length} active`}
          changeType="neutral"
          icon={TrendingDown}
          color="bg-orange-500"
        />
      </div>

      {/* Charts Row */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <ExpenseChart data={analytics.monthlyTrend} />
        <CategoryBreakdown data={analytics.topCategories} categories={categories} />
      </div>

      {/* Recent Expenses */}
      <RecentExpenses expenses={expenses} categories={categories} />
    </div>
  );
}