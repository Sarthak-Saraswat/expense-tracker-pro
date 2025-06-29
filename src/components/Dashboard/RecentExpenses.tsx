import React from 'react';
import { Expense, Category } from '../../types';
import { formatDateShort } from '../../utils/analytics';
import { useCurrency } from '../../contexts/CurrencyContext';
import * as LucideIcons from 'lucide-react';

interface RecentExpensesProps {
  expenses: Expense[];
  categories: Category[];
}

export function RecentExpenses({ expenses, categories }: RecentExpensesProps) {
  const { convertAmount, formatCurrency } = useCurrency();
  
  const recentExpenses = expenses
    .sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime())
    .slice(0, 5);

  const getCategory = (categoryId: string) => 
    categories.find(c => c.id === categoryId);

  const getCategoryIcon = (iconName: string) => {
    const IconComponent = (LucideIcons as any)[iconName];
    return IconComponent || LucideIcons.Receipt;
  };

  return (
    <div className="bg-white rounded-xl p-6 border border-gray-200">
      <div className="flex items-center justify-between mb-6">
        <h3 className="text-lg font-semibold text-gray-900">Recent Expenses</h3>
        <button className="text-sm text-blue-600 hover:text-blue-700 font-medium">
          View all
        </button>
      </div>
      
      <div className="space-y-4">
        {recentExpenses.map((expense) => {
          const category = getCategory(expense.categoryId);
          const IconComponent = getCategoryIcon(category?.icon || 'Receipt');
          const convertedAmount = convertAmount(expense.amount);
          
          return (
            <div key={expense.id} className="flex items-center space-x-4 p-3 hover:bg-gray-50 rounded-lg transition-colors">
              <div 
                className="w-10 h-10 rounded-lg flex items-center justify-center"
                style={{ backgroundColor: `${category?.color}20` }}
              >
                <IconComponent 
                  className="w-5 h-5" 
                  style={{ color: category?.color }}
                />
              </div>
              
              <div className="flex-1">
                <p className="font-medium text-gray-900">{expense.description}</p>
                <p className="text-sm text-gray-500">
                  {category?.name} • {formatDateShort(expense.date)}
                </p>
              </div>
              
              <div className="text-right">
                <p className="font-semibold text-gray-900">{formatCurrency(convertedAmount)}</p>
                <p className="text-xs text-gray-500 capitalize">{expense.paymentMethod.replace('_', ' ')}</p>
              </div>
            </div>
          );
        })}
        
        {recentExpenses.length === 0 && (
          <div className="text-center py-8">
            <p className="text-gray-500">No expenses yet. Add your first expense to get started!</p>
          </div>
        )}
      </div>
    </div>
  );
}