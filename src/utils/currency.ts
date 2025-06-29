import { Currency, ExchangeRates, CurrencySettings } from '../types';

export const SUPPORTED_CURRENCIES: Currency[] = [
  { code: 'USD', name: 'US Dollar', symbol: '$', flag: '🇺🇸' },
  { code: 'EUR', name: 'Euro', symbol: '€', flag: '🇪🇺' },
  { code: 'GBP', name: 'British Pound', symbol: '£', flag: '🇬🇧' },
  { code: 'INR', name: 'Indian Rupee', symbol: '₹', flag: '🇮🇳' },
  { code: 'JPY', name: 'Japanese Yen', symbol: '¥', flag: '🇯🇵' },
  { code: 'CAD', name: 'Canadian Dollar', symbol: 'C$', flag: '🇨🇦' },
  { code: 'AUD', name: 'Australian Dollar', symbol: 'A$', flag: '🇦🇺' },
  { code: 'CHF', name: 'Swiss Franc', symbol: 'CHF', flag: '🇨🇭' },
  { code: 'CNY', name: 'Chinese Yuan', symbol: '¥', flag: '🇨🇳' },
  { code: 'SGD', name: 'Singapore Dollar', symbol: 'S$', flag: '🇸🇬' },
  { code: 'HKD', name: 'Hong Kong Dollar', symbol: 'HK$', flag: '🇭🇰' },
  { code: 'KRW', name: 'South Korean Won', symbol: '₩', flag: '🇰🇷' },
  { code: 'MXN', name: 'Mexican Peso', symbol: '$', flag: '🇲🇽' },
  { code: 'BRL', name: 'Brazilian Real', symbol: 'R$', flag: '🇧🇷' },
  { code: 'ZAR', name: 'South African Rand', symbol: 'R', flag: '🇿🇦' },
];

const CURRENCY_STORAGE_KEY = 'currency_settings';

// Mock exchange rates - in production, you'd fetch from an API like exchangerate-api.com
const MOCK_EXCHANGE_RATES: ExchangeRates = {
  USD: 1,
  EUR: 0.85,
  GBP: 0.73,
  INR: 83.12,
  JPY: 110.25,
  CAD: 1.25,
  AUD: 1.35,
  CHF: 0.92,
  CNY: 6.45,
  SGD: 1.35,
  HKD: 7.85,
  KRW: 1180.50,
  MXN: 18.25,
  BRL: 5.15,
  ZAR: 15.25,
};

export function getCurrencySettings(): CurrencySettings {
  try {
    const stored = localStorage.getItem(CURRENCY_STORAGE_KEY);
    if (stored) {
      return JSON.parse(stored);
    }
  } catch (error) {
    console.error('Error loading currency settings:', error);
  }

  // Default settings
  return {
    baseCurrency: 'USD',
    displayCurrency: 'USD',
    exchangeRates: MOCK_EXCHANGE_RATES,
    lastUpdated: new Date().toISOString(),
  };
}

export function saveCurrencySettings(settings: CurrencySettings): void {
  try {
    localStorage.setItem(CURRENCY_STORAGE_KEY, JSON.stringify(settings));
  } catch (error) {
    console.error('Error saving currency settings:', error);
  }
}

export function updateDisplayCurrency(currencyCode: string): CurrencySettings {
  const settings = getCurrencySettings();
  const updatedSettings = {
    ...settings,
    displayCurrency: currencyCode,
  };
  saveCurrencySettings(updatedSettings);
  return updatedSettings;
}

export async function fetchExchangeRates(baseCurrency: string = 'USD'): Promise<ExchangeRates> {
  try {
    // In production, use a real API like:
    // const response = await fetch(`https://api.exchangerate-api.com/v4/latest/${baseCurrency}`);
    // const data = await response.json();
    // return data.rates;
    
    // For demo purposes, return mock data with some variation
    const rates = { ...MOCK_EXCHANGE_RATES };
    
    // Add small random variations to simulate real-time rates
    Object.keys(rates).forEach(currency => {
      if (currency !== baseCurrency) {
        const variation = (Math.random() - 0.5) * 0.02; // ±1% variation
        rates[currency] = rates[currency] * (1 + variation);
      }
    });
    
    return rates;
  } catch (error) {
    console.error('Error fetching exchange rates:', error);
    return MOCK_EXCHANGE_RATES;
  }
}

export function convertCurrency(
  amount: number,
  fromCurrency: string,
  toCurrency: string,
  exchangeRates: ExchangeRates
): number {
  if (fromCurrency === toCurrency) {
    return amount;
  }

  // Convert to USD first (base currency)
  const usdAmount = fromCurrency === 'USD' ? amount : amount / exchangeRates[fromCurrency];
  
  // Convert from USD to target currency
  const convertedAmount = toCurrency === 'USD' ? usdAmount : usdAmount * exchangeRates[toCurrency];
  
  return convertedAmount;
}

export function formatCurrencyWithCode(amount: number, currencyCode: string): string {
  const currency = SUPPORTED_CURRENCIES.find(c => c.code === currencyCode);
  
  if (!currency) {
    return amount.toFixed(2);
  }

  // Special formatting for certain currencies
  const options: Intl.NumberFormatOptions = {
    style: 'currency',
    currency: currencyCode,
  };

  // For currencies like JPY and KRW that don't use decimal places
  if (['JPY', 'KRW'].includes(currencyCode)) {
    options.minimumFractionDigits = 0;
    options.maximumFractionDigits = 0;
  }

  try {
    return new Intl.NumberFormat('en-US', options).format(amount);
  } catch (error) {
    // Fallback formatting
    return `${currency.symbol}${amount.toFixed(currencyCode === 'JPY' || currencyCode === 'KRW' ? 0 : 2)}`;
  }
}

export function getCurrencySymbol(currencyCode: string): string {
  const currency = SUPPORTED_CURRENCIES.find(c => c.code === currencyCode);
  return currency?.symbol || currencyCode;
}

export function getCurrencyName(currencyCode: string): string {
  const currency = SUPPORTED_CURRENCIES.find(c => c.code === currencyCode);
  return currency?.name || currencyCode;
}

export function getCurrencyFlag(currencyCode: string): string {
  const currency = SUPPORTED_CURRENCIES.find(c => c.code === currencyCode);
  return currency?.flag || '🌍';
}