import React, { createContext, useContext, useEffect, useState } from 'react';
import { Expense, Category, Budget, ExpenseFilters } from '../types';
import {
  getExpenses,
  getCategories,
  getBudgets,
  addExpense as addExpenseToStorage,
  updateExpense as updateExpenseInStorage,
  deleteExpense as deleteExpenseFromStorage,
  addCategory as addCategoryToStorage,
  addBudget as addBudgetToStorage,
  initializeDefaultData,
} from '../utils/storage';

interface ExpenseContextType {
  expenses: Expense[];
  categories: Category[];
  budgets: Budget[];
  filteredExpenses: Expense[];
  filters: ExpenseFilters;
  addExpense: (expense: Omit<Expense, 'id' | 'createdAt' | 'updatedAt'>) => void;
  updateExpense: (id: string, updates: Partial<Expense>) => void;
  deleteExpense: (id: string) => void;
  addCategory: (category: Omit<Category, 'id' | 'createdAt'>) => void;
  addBudget: (budget: Omit<Budget, 'id' | 'createdAt'>) => void;
  setFilters: (filters: ExpenseFilters) => void;
  clearFilters: () => void;
}

const ExpenseContext = createContext<ExpenseContextType | undefined>(undefined);

export function ExpenseProvider({ children }: { children: React.ReactNode }) {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [categories, setCategories] = useState<Category[]>([]);
  const [budgets, setBudgets] = useState<Budget[]>([]);
  const [filters, setFilters] = useState<ExpenseFilters>({});

  useEffect(() => {
    initializeDefaultData();
    setExpenses(getExpenses());
    setCategories(getCategories());
    setBudgets(getBudgets());
  }, []);

  const addExpense = (expense: Omit<Expense, 'id' | 'createdAt' | 'updatedAt'>) => {
    const newExpense = addExpenseToStorage(expense);
    setExpenses(prev => [...prev, newExpense]);
  };

  const updateExpense = (id: string, updates: Partial<Expense>) => {
    const updatedExpense = updateExpenseInStorage(id, updates);
    if (updatedExpense) {
      setExpenses(prev => prev.map(e => e.id === id ? updatedExpense : e));
    }
  };

  const deleteExpense = (id: string) => {
    const success = deleteExpenseFromStorage(id);
    if (success) {
      setExpenses(prev => prev.filter(e => e.id !== id));
    }
  };

  const addCategory = (category: Omit<Category, 'id' | 'createdAt'>) => {
    const newCategory = addCategoryToStorage(category);
    setCategories(prev => [...prev, newCategory]);
  };

  const addBudget = (budget: Omit<Budget, 'id' | 'createdAt'>) => {
    const newBudget = addBudgetToStorage(budget);
    setBudgets(prev => [...prev, newBudget]);
  };

  const clearFilters = () => {
    setFilters({});
  };

  // Filter expenses based on current filters
  const filteredExpenses = expenses.filter(expense => {
    if (filters.category && expense.categoryId !== filters.category) {
      return false;
    }
    
    if (filters.dateRange) {
      const expenseDate = new Date(expense.date);
      const startDate = new Date(filters.dateRange.start);
      const endDate = new Date(filters.dateRange.end);
      if (expenseDate < startDate || expenseDate > endDate) {
        return false;
      }
    }
    
    if (filters.minAmount && expense.amount < filters.minAmount) {
      return false;
    }
    
    if (filters.maxAmount && expense.amount > filters.maxAmount) {
      return false;
    }
    
    if (filters.paymentMethod && expense.paymentMethod !== filters.paymentMethod) {
      return false;
    }
    
    return true;
  });

  const value: ExpenseContextType = {
    expenses,
    categories,
    budgets,
    filteredExpenses,
    filters,
    addExpense,
    updateExpense,
    deleteExpense,
    addCategory,
    addBudget,
    setFilters,
    clearFilters,
  };

  return (
    <ExpenseContext.Provider value={value}>
      {children}
    </ExpenseContext.Provider>
  );
}

export function useExpense() {
  const context = useContext(ExpenseContext);
  if (!context) {
    throw new Error('useExpense must be used within an ExpenseProvider');
  }
  return context;
}