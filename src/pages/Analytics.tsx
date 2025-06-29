import React from 'react';
import { useExpense } from '../contexts/ExpenseContext';
import { useCurrency } from '../contexts/CurrencyContext';
import { calculateSpendingAnalytics } from '../utils/analytics';
import { ExpenseChart } from '../components/Dashboard/ExpenseChart';
import { CategoryBreakdown } from '../components/Dashboard/CategoryBreakdown';

export function Analytics() {
  const { expenses, categories } = useExpense();
  const { convertAmount, formatCurrency } = useCurrency();
  const analytics = calculateSpendingAnalytics(expenses, categories);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Analytics & Insights</h1>
        <select className="border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-transparent">
          <option>Last 6 months</option>
          <option>Last 12 months</option>
          <option>This year</option>
          <option>All time</option>
        </select>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <h3 className="text-sm font-medium text-gray-600 mb-2">Total Expenses</h3>
          <p className="text-3xl font-bold text-gray-900">{formatCurrency(convertAmount(analytics.totalSpent))}</p>
        </div>
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <h3 className="text-sm font-medium text-gray-600 mb-2">Daily Average</h3>
          <p className="text-3xl font-bold text-gray-900">{formatCurrency(convertAmount(analytics.averageDaily))}</p>
        </div>
        <div className="bg-white rounded-xl p-6 border border-gray-200">
          <h3 className="text-sm font-medium text-gray-600 mb-2">Active Categories</h3>
          <p className="text-3xl font-bold text-gray-900">{analytics.topCategories.length}</p>
        </div>
      </div>

      {/* Charts */}
      <div className="space-y-6">
        <ExpenseChart data={analytics.monthlyTrend} />
        <CategoryBreakdown data={analytics.topCategories} categories={categories} />
      </div>

      {/* Insights */}
      <div className="bg-white rounded-xl p-6 border border-gray-200">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Spending Insights</h3>
        <div className="space-y-3">
          {analytics.topCategories.length > 0 && (
            <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
              <span className="text-sm text-blue-900">
                Your top spending category is {categories.find(c => c.id === analytics.topCategories[0].categoryId)?.name}
              </span>
              <span className="text-sm font-semibold text-blue-900">
                {analytics.topCategories[0].percentage.toFixed(1)}% of total
              </span>
            </div>
          )}
          <div className="flex items-center justify-between p-3 bg-green-50 rounded-lg">
            <span className="text-sm text-green-900">
              Your daily spending average is {formatCurrency(convertAmount(analytics.averageDaily))}
            </span>
          </div>
          {expenses.length > 0 && (
            <div className="flex items-center justify-between p-3 bg-purple-50 rounded-lg">
              <span className="text-sm text-purple-900">
                You've tracked {expenses.length} expenses across {categories.length} categories
              </span>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}