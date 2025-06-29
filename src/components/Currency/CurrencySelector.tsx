import React, { useState } from 'react';
import { ChevronDown, RefreshCw } from 'lucide-react';
import { useCurrency } from '../../contexts/CurrencyContext';
import { SUPPORTED_CURRENCIES, getCurrencyFlag } from '../../utils/currency';

interface CurrencySelectorProps {
  showLabel?: boolean;
  compact?: boolean;
}

export function CurrencySelector({ showLabel = true, compact = false }: CurrencySelectorProps) {
  const { displayCurrency, updateCurrency, refreshExchangeRates, isLoading } = useCurrency();
  const [isOpen, setIsOpen] = useState(false);

  const currentCurrency = SUPPORTED_CURRENCIES.find(c => c.code === displayCurrency);

  const handleCurrencyChange = (currencyCode: string) => {
    updateCurrency(currencyCode);
    setIsOpen(false);
  };

  const handleRefreshRates = async (e: React.MouseEvent) => {
    e.stopPropagation();
    await refreshExchangeRates();
  };

  if (compact) {
    return (
      <div className="relative">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="flex items-center space-x-1 px-2 py-1 text-sm text-gray-600 hover:text-gray-900 transition-colors"
        >
          <span>{getCurrencyFlag(displayCurrency)}</span>
          <span className="font-medium">{displayCurrency}</span>
          <ChevronDown className="w-3 h-3" />
        </button>

        {isOpen && (
          <>
            <div 
              className="fixed inset-0 z-10" 
              onClick={() => setIsOpen(false)}
            />
            <div className="absolute right-0 top-full mt-1 w-48 bg-white rounded-lg shadow-lg border border-gray-200 z-20 max-h-64 overflow-y-auto">
              <div className="p-2 border-b border-gray-100">
                <button
                  onClick={handleRefreshRates}
                  disabled={isLoading}
                  className="flex items-center space-x-2 w-full px-2 py-1 text-xs text-gray-600 hover:text-blue-600 transition-colors disabled:opacity-50"
                >
                  <RefreshCw className={`w-3 h-3 ${isLoading ? 'animate-spin' : ''}`} />
                  <span>Refresh Rates</span>
                </button>
              </div>
              {SUPPORTED_CURRENCIES.map((currency) => (
                <button
                  key={currency.code}
                  onClick={() => handleCurrencyChange(currency.code)}
                  className={`w-full flex items-center space-x-3 px-3 py-2 text-sm hover:bg-gray-50 transition-colors ${
                    currency.code === displayCurrency ? 'bg-blue-50 text-blue-700' : 'text-gray-700'
                  }`}
                >
                  <span className="text-base">{currency.flag}</span>
                  <div className="flex-1 text-left">
                    <div className="font-medium">{currency.code}</div>
                    <div className="text-xs text-gray-500 truncate">{currency.name}</div>
                  </div>
                  <span className="text-xs text-gray-400">{currency.symbol}</span>
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    );
  }

  return (
    <div className="space-y-2">
      {showLabel && (
        <label className="block text-sm font-medium text-gray-700">
          Display Currency
        </label>
      )}
      
      <div className="relative">
        <button
          onClick={() => setIsOpen(!isOpen)}
          className="w-full flex items-center justify-between px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent bg-white hover:bg-gray-50 transition-colors"
        >
          <div className="flex items-center space-x-3">
            <span className="text-lg">{currentCurrency?.flag}</span>
            <div className="text-left">
              <div className="font-medium text-gray-900">{currentCurrency?.code}</div>
              <div className="text-sm text-gray-500">{currentCurrency?.name}</div>
            </div>
          </div>
          <ChevronDown className="w-4 h-4 text-gray-400" />
        </button>

        {isOpen && (
          <>
            <div 
              className="fixed inset-0 z-10" 
              onClick={() => setIsOpen(false)}
            />
            <div className="absolute top-full mt-1 w-full bg-white rounded-lg shadow-lg border border-gray-200 z-20 max-h-64 overflow-y-auto">
              <div className="p-3 border-b border-gray-100">
                <button
                  onClick={handleRefreshRates}
                  disabled={isLoading}
                  className="flex items-center space-x-2 text-sm text-gray-600 hover:text-blue-600 transition-colors disabled:opacity-50"
                >
                  <RefreshCw className={`w-4 h-4 ${isLoading ? 'animate-spin' : ''}`} />
                  <span>Refresh Exchange Rates</span>
                </button>
                <p className="text-xs text-gray-500 mt-1">
                  Last updated: {new Date().toLocaleTimeString()}
                </p>
              </div>
              
              {SUPPORTED_CURRENCIES.map((currency) => (
                <button
                  key={currency.code}
                  onClick={() => handleCurrencyChange(currency.code)}
                  className={`w-full flex items-center space-x-3 px-3 py-3 hover:bg-gray-50 transition-colors ${
                    currency.code === displayCurrency ? 'bg-blue-50 text-blue-700' : 'text-gray-700'
                  }`}
                >
                  <span className="text-lg">{currency.flag}</span>
                  <div className="flex-1 text-left">
                    <div className="font-medium">{currency.code}</div>
                    <div className="text-sm text-gray-500">{currency.name}</div>
                  </div>
                  <span className="text-sm text-gray-400">{currency.symbol}</span>
                </button>
              ))}
            </div>
          </>
        )}
      </div>
    </div>
  );
}