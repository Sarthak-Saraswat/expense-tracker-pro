import React from 'react';
import { User, Bell, Download, Trash2, Database, DollarSign } from 'lucide-react';
import { CurrencySelector } from '../components/Currency/CurrencySelector';
import { useCurrency } from '../contexts/CurrencyContext';

export function Settings() {
  const { displayCurrency, currencySettings, refreshExchangeRates, isLoading } = useCurrency();

  return (
    <div className="space-y-6">
      <h1 className="text-2xl font-bold text-gray-900">Settings</h1>

      {/* Currency Settings */}
      <div className="bg-white rounded-xl p-6 border border-gray-200">
        <div className="flex items-center space-x-3 mb-6">
          <DollarSign className="w-5 h-5 text-gray-600" />
          <h2 className="text-lg font-semibold text-gray-900">Currency Settings</h2>
        </div>
        
        <div className="space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <CurrencySelector />
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Exchange Rates
              </label>
              <div className="p-3 bg-gray-50 rounded-lg">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm text-gray-600">Last Updated</span>
                  <span className="text-sm font-medium text-gray-900">
                    {new Date(currencySettings.lastUpdated).toLocaleString()}
                  </span>
                </div>
                <button
                  onClick={refreshExchangeRates}
                  disabled={isLoading}
                  className="w-full px-3 py-2 text-sm bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  {isLoading ? 'Updating...' : 'Refresh Exchange Rates'}
                </button>
              </div>
            </div>
          </div>

          <div className="p-4 bg-blue-50 rounded-lg">
            <h4 className="font-medium text-blue-900 mb-2">Current Display Currency</h4>
            <p className="text-sm text-blue-800">
              All amounts are displayed in <strong>{displayCurrency}</strong>. 
              Your expenses are automatically converted using current exchange rates.
            </p>
          </div>
        </div>
      </div>

      {/* Profile Settings */}
      <div className="bg-white rounded-xl p-6 border border-gray-200">
        <div className="flex items-center space-x-3 mb-6">
          <User className="w-5 h-5 text-gray-600" />
          <h2 className="text-lg font-semibold text-gray-900">Profile</h2>
        </div>
        
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Name</label>
            <input
              type="text"
              defaultValue="John Doe"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">Email</label>
            <input
              type="email"
              defaultValue="john@example.com"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>
      </div>

      {/* Notifications */}
      <div className="bg-white rounded-xl p-6 border border-gray-200">
        <div className="flex items-center space-x-3 mb-6">
          <Bell className="w-5 h-5 text-gray-600" />
          <h2 className="text-lg font-semibold text-gray-900">Notifications</h2>
        </div>
        
        <div className="space-y-4">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium text-gray-900">Budget Alerts</h3>
              <p className="text-sm text-gray-600">Get notified when approaching budget limits</p>
            </div>
            <input type="checkbox" defaultChecked className="rounded" />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium text-gray-900">Weekly Summary</h3>
              <p className="text-sm text-gray-600">Receive weekly spending summaries</p>
            </div>
            <input type="checkbox" defaultChecked className="rounded" />
          </div>
          <div className="flex items-center justify-between">
            <div>
              <h3 className="font-medium text-gray-900">Currency Rate Updates</h3>
              <p className="text-sm text-gray-600">Get notified when exchange rates change significantly</p>
            </div>
            <input type="checkbox" className="rounded" />
          </div>
        </div>
      </div>

      {/* Data Management */}
      <div className="bg-white rounded-xl p-6 border border-gray-200">
        <div className="flex items-center space-x-3 mb-6">
          <Database className="w-5 h-5 text-gray-600" />
          <h2 className="text-lg font-semibold text-gray-900">Data Management</h2>
        </div>
        
        <div className="space-y-4">
          <button className="flex items-center space-x-3 p-3 border border-gray-300 rounded-lg hover:bg-gray-50 transition-colors w-full text-left">
            <Download className="w-5 h-5 text-blue-600" />
            <div>
              <h3 className="font-medium text-gray-900">Export Data</h3>
              <p className="text-sm text-gray-600">Download your expenses as CSV with currency conversion</p>
            </div>
          </button>
          
          <button className="flex items-center space-x-3 p-3 border border-red-300 rounded-lg hover:bg-red-50 transition-colors w-full text-left">
            <Trash2 className="w-5 h-5 text-red-600" />
            <div>
              <h3 className="font-medium text-red-900">Clear All Data</h3>
              <p className="text-sm text-red-600">Permanently delete all expenses and categories</p>
            </div>
          </button>
        </div>
      </div>

      {/* Save Button */}
      <div className="flex justify-end">
        <button className="bg-blue-600 hover:bg-blue-700 text-white px-6 py-2 rounded-lg transition-colors">
          Save Changes
        </button>
      </div>
    </div>
  );
}