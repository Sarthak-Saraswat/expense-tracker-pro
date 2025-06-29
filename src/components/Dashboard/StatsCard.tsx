import React from 'react';
import { DivideIcon as LucideIcon } from 'lucide-react';
import { useCurrency } from '../../contexts/CurrencyContext';

interface StatsCardProps {
  title: string;
  value: number;
  change: string;
  changeType: 'increase' | 'decrease' | 'neutral';
  icon: LucideIcon;
  color: string;
}

export function StatsCard({ title, value, change, changeType, icon: Icon, color }: StatsCardProps) {
  const { convertAmount, formatCurrency } = useCurrency();
  
  const changeColors = {
    increase: 'text-red-600 bg-red-50',
    decrease: 'text-green-600 bg-green-50',
    neutral: 'text-gray-600 bg-gray-50',
  };

  const convertedValue = convertAmount(value);

  return (
    <div className="bg-white rounded-xl p-6 border border-gray-200 hover:shadow-lg transition-shadow duration-200">
      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-gray-600">{title}</p>
          <p className="text-2xl font-bold text-gray-900 mt-1">{formatCurrency(convertedValue)}</p>
          <div className="flex items-center mt-2">
            <span className={`text-xs font-medium px-2 py-1 rounded-full ${changeColors[changeType]}`}>
              {change}
            </span>
          </div>
        </div>
        <div className={`w-12 h-12 rounded-lg flex items-center justify-center ${color}`}>
          <Icon className="w-6 h-6 text-white" />
        </div>
      </div>
    </div>
  );
}