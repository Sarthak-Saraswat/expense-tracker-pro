import React, { useState } from 'react';
import { ExpenseProvider } from './contexts/ExpenseContext';
import { CurrencyProvider } from './contexts/CurrencyContext';
import { Sidebar } from './components/Layout/Sidebar';
import { Header } from './components/Layout/Header';
import { ExpenseModal } from './components/Expenses/ExpenseModal';
import { Dashboard } from './pages/Dashboard';
import { Expenses } from './pages/Expenses';
import { Analytics } from './pages/Analytics';
import { Budgets } from './pages/Budgets';
import { Categories } from './pages/Categories';
import { Settings } from './pages/Settings';

function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [showAddExpenseModal, setShowAddExpenseModal] = useState(false);

  const renderContent = () => {
    switch (activeTab) {
      case 'dashboard':
        return <Dashboard />;
      case 'expenses':
        return <Expenses />;
      case 'analytics':
        return <Analytics />;
      case 'budgets':
        return <Budgets />;
      case 'categories':
        return <Categories />;
      case 'settings':
        return <Settings />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <CurrencyProvider>
      <ExpenseProvider>
        <div className="flex h-screen bg-gray-50">
          {/* Sidebar */}
          <Sidebar activeTab={activeTab} onTabChange={setActiveTab} />
          
          {/* Main Content */}
          <div className="flex-1 flex flex-col overflow-hidden">
            <Header onAddExpense={() => setShowAddExpenseModal(true)} />
            
            <main className="flex-1 overflow-y-auto p-6">
              {renderContent()}
            </main>
          </div>

          {/* Add Expense Modal */}
          <ExpenseModal
            isOpen={showAddExpenseModal}
            onClose={() => setShowAddExpenseModal(false)}
          />
        </div>
      </ExpenseProvider>
    </CurrencyProvider>
  );
}

export default App;