import { Expense, Category, Budget } from '../types';

const STORAGE_KEYS = {
  EXPENSES: 'expenses',
  CATEGORIES: 'categories',
  BUDGETS: 'budgets',
} as const;

// Generic storage functions
function getFromStorage<T>(key: string): T[] {
  try {
    const data = localStorage.getItem(key);
    return data ? JSON.parse(data) : [];
  } catch (error) {
    console.error(`Error reading ${key} from storage:`, error);
    return [];
  }
}

function saveToStorage<T>(key: string, data: T[]): void {
  try {
    localStorage.setItem(key, JSON.stringify(data));
  } catch (error) {
    console.error(`Error saving ${key} to storage:`, error);
  }
}

// Expense functions
export function getExpenses(): Expense[] {
  return getFromStorage<Expense>(STORAGE_KEYS.EXPENSES);
}

export function saveExpenses(expenses: Expense[]): void {
  saveToStorage(STORAGE_KEYS.EXPENSES, expenses);
}

export function addExpense(expense: Omit<Expense, 'id' | 'createdAt' | 'updatedAt'>): Expense {
  const expenses = getExpenses();
  const newExpense: Expense = {
    ...expense,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
  };
  
  expenses.push(newExpense);
  saveExpenses(expenses);
  return newExpense;
}

export function updateExpense(id: string, updates: Partial<Expense>): Expense | null {
  const expenses = getExpenses();
  const index = expenses.findIndex(e => e.id === id);
  
  if (index === -1) return null;
  
  expenses[index] = {
    ...expenses[index],
    ...updates,
    updatedAt: new Date().toISOString(),
  };
  
  saveExpenses(expenses);
  return expenses[index];
}

export function deleteExpense(id: string): boolean {
  const expenses = getExpenses();
  const filteredExpenses = expenses.filter(e => e.id !== id);
  
  if (filteredExpenses.length === expenses.length) return false;
  
  saveExpenses(filteredExpenses);
  return true;
}

// Category functions
export function getCategories(): Category[] {
  return getFromStorage<Category>(STORAGE_KEYS.CATEGORIES);
}

export function saveCategories(categories: Category[]): void {
  saveToStorage(STORAGE_KEYS.CATEGORIES, categories);
}

export function addCategory(category: Omit<Category, 'id' | 'createdAt'>): Category {
  const categories = getCategories();
  const newCategory: Category = {
    ...category,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
  };
  
  categories.push(newCategory);
  saveCategories(categories);
  return newCategory;
}

// Budget functions
export function getBudgets(): Budget[] {
  return getFromStorage<Budget>(STORAGE_KEYS.BUDGETS);
}

export function saveBudgets(budgets: Budget[]): void {
  saveToStorage(STORAGE_KEYS.BUDGETS, budgets);
}

export function addBudget(budget: Omit<Budget, 'id' | 'createdAt'>): Budget {
  const budgets = getBudgets();
  const newBudget: Budget = {
    ...budget,
    id: crypto.randomUUID(),
    createdAt: new Date().toISOString(),
  };
  
  budgets.push(newBudget);
  saveBudgets(budgets);
  return newBudget;
}

// Initialize default data
export function initializeDefaultData(): void {
  if (getCategories().length === 0) {
    const defaultCategories = [
      { name: 'Food & Dining', color: '#EF4444', icon: 'UtensilsCrossed' },
      { name: 'Transportation', color: '#3B82F6', icon: 'Car' },
      { name: 'Entertainment', color: '#8B5CF6', icon: 'Gamepad2' },
      { name: 'Shopping', color: '#EC4899', icon: 'ShoppingBag' },
      { name: 'Health & Medical', color: '#10B981', icon: 'Heart' },
      { name: 'Bills & Utilities', color: '#F59E0B', icon: 'Receipt' },
      { name: 'Education', color: '#6366F1', icon: 'GraduationCap' },
      { name: 'Travel', color: '#14B8A6', icon: 'Plane' },
    ];
    
    defaultCategories.forEach(category => addCategory(category));
  }
}