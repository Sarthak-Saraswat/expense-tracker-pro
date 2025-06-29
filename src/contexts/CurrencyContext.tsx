import React, { createContext, useContext, useEffect, useState } from 'react';
import { CurrencySettings } from '../types';
import {
  getCurrencySettings,
  saveCurrencySettings,
  updateDisplayCurrency,
  fetchExchangeRates,
  convertCurrency,
  formatCurrencyWithCode,
} from '../utils/currency';

interface CurrencyContextType {
  currencySettings: CurrencySettings;
  displayCurrency: string;
  updateCurrency: (currencyCode: string) => void;
  convertAmount: (amount: number, fromCurrency?: string) => number;
  formatCurrency: (amount: number, currencyCode?: string) => string;
  refreshExchangeRates: () => Promise<void>;
  isLoading: boolean;
}

const CurrencyContext = createContext<CurrencyContextType | undefined>(undefined);

export function CurrencyProvider({ children }: { children: React.ReactNode }) {
  const [currencySettings, setCurrencySettings] = useState<CurrencySettings>(getCurrencySettings());
  const [isLoading, setIsLoading] = useState(false);

  useEffect(() => {
    // Load initial settings and refresh rates if they're old
    const settings = getCurrencySettings();
    setCurrencySettings(settings);
    
    // Refresh rates if they're more than 1 hour old
    const lastUpdated = new Date(settings.lastUpdated);
    const oneHourAgo = new Date(Date.now() - 60 * 60 * 1000);
    
    if (lastUpdated < oneHourAgo) {
      refreshExchangeRates();
    }
  }, []);

  const updateCurrency = (currencyCode: string) => {
    const updatedSettings = updateDisplayCurrency(currencyCode);
    setCurrencySettings(updatedSettings);
  };

  const convertAmount = (amount: number, fromCurrency: string = currencySettings.baseCurrency): number => {
    return convertCurrency(
      amount,
      fromCurrency,
      currencySettings.displayCurrency,
      currencySettings.exchangeRates
    );
  };

  const formatCurrency = (amount: number, currencyCode?: string): string => {
    const currency = currencyCode || currencySettings.displayCurrency;
    return formatCurrencyWithCode(amount, currency);
  };

  const refreshExchangeRates = async () => {
    setIsLoading(true);
    try {
      const newRates = await fetchExchangeRates(currencySettings.baseCurrency);
      const updatedSettings: CurrencySettings = {
        ...currencySettings,
        exchangeRates: newRates,
        lastUpdated: new Date().toISOString(),
      };
      
      setCurrencySettings(updatedSettings);
      saveCurrencySettings(updatedSettings);
    } catch (error) {
      console.error('Failed to refresh exchange rates:', error);
    } finally {
      setIsLoading(false);
    }
  };

  const value: CurrencyContextType = {
    currencySettings,
    displayCurrency: currencySettings.displayCurrency,
    updateCurrency,
    convertAmount,
    formatCurrency,
    refreshExchangeRates,
    isLoading,
  };

  return (
    <CurrencyContext.Provider value={value}>
      {children}
    </CurrencyContext.Provider>
  );
}

export function useCurrency() {
  const context = useContext(CurrencyContext);
  if (!context) {
    throw new Error('useCurrency must be used within a CurrencyProvider');
  }
  return context;
}