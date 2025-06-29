import React, { useState } from 'react';
import { ExpenseList } from '../components/Expenses/ExpenseList';
import { ExpenseModal } from '../components/Expenses/ExpenseModal';
import { Expense } from '../types';

export function Expenses() {
  const [showModal, setShowModal] = useState(false);
  const [editingExpense, setEditingExpense] = useState<Expense | undefined>(undefined);

  const handleAddExpense = () => {
    setEditingExpense(undefined);
    setShowModal(true);
  };

  const handleEditExpense = (expense: Expense) => {
    setEditingExpense(expense);
    setShowModal(true);
  };

  const handleCloseModal = () => {
    setShowModal(false);
    setEditingExpense(undefined);
  };

  return (
    <div>
      <ExpenseList onEditExpense={handleEditExpense} />
      <ExpenseModal
        isOpen={showModal}
        onClose={handleCloseModal}
        expense={editingExpense}
      />
    </div>
  );
}