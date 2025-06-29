import React from 'react';
import { Target, Plus, TrendingUp } from 'lucide-react';

export function Budgets() {
  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h1 className="text-2xl font-bold text-gray-900">Budget Management</h1>
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-4 py-2 rounded-lg flex items-center space-x-2 transition-colors">
          <Plus className="w-4 h-4" />
          <span>Set Budget</span>
        </button>
      </div>

      {/* Coming Soon */}
      <div className="bg-white rounded-xl p-12 border border-gray-200 text-center">
        <div className="w-16 h-16 bg-blue-100 rounded-full flex items-center justify-center mx-auto mb-4">
          <Target className="w-8 h-8 text-blue-600" />
        </div>
        <h3 className="text-xl font-semibold text-gray-900 mb-2">Budget Tracking Coming Soon</h3>
        <p className="text-gray-600 mb-6 max-w-md mx-auto">
          Set spending limits for different categories, track your progress, and get notifications when you're approaching your limits.
        </p>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 max-w-2xl mx-auto">
          <div className="p-4 bg-gray-50 rounded-lg">
            <TrendingUp className="w-6 h-6 text-blue-600 mx-auto mb-2" />
            <h4 className="font-medium text-gray-900">Monthly Budgets</h4>
            <p className="text-sm text-gray-600">Set monthly spending limits by category</p>
          </div>
          <div className="p-4 bg-gray-50 rounded-lg">
            <Target className="w-6 h-6 text-green-600 mx-auto mb-2" />
            <h4 className="font-medium text-gray-900">Progress Tracking</h4>
            <p className="text-sm text-gray-600">Visual progress bars and alerts</p>
          </div>
          <div className="p-4 bg-gray-50 rounded-lg">
            <Plus className="w-6 h-6 text-purple-600 mx-auto mb-2" />
            <h4 className="font-medium text-gray-900">Smart Suggestions</h4>
            <p className="text-sm text-gray-600">AI-powered budget recommendations</p>
          </div>
        </div>
      </div>
    </div>
  );
}