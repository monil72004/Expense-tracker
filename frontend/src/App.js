import React, { useState, useEffect } from 'react';
import BalanceSummary from './components/BalanceSummary';
import AddExpenseForm from './components/AddExpenseForm';
import AddIncomeForm from './components/AddIncomeForm';
import ExpenseList from './components/ExpenseList';
import IncomeList from './components/IncomeList';
import ErrorModal from './components/ErrorModal';

function App() {
  const [expenses, setExpenses] = useState([]);
  const [incomes, setIncomes] = useState([]);
  const [totalExpense, setTotalExpense] = useState(0);
  const [totalIncome, setTotalIncome] = useState(0);
  const [balance, setBalance] = useState(0);
  const [error, setError] = useState(null);

  const fetchTransactions = async () => {
    try {
      const response = await fetch('/api/transactions');
      const data = await response.json();
      setExpenses(data.expenses);
      setIncomes(data.incomes);
      const expenseSum = data.expenses.reduce((sum, item) => sum + item.amount, 0);
      const incomeSum  = data.incomes.reduce((sum, item) => sum + item.amount, 0);
      setTotalExpense(expenseSum);
      setTotalIncome(incomeSum);
      setBalance(incomeSum - expenseSum);
    } catch (err) {
      setError('Failed to fetch transactions. Is the server running?');
    }
  };

  useEffect(() => { fetchTransactions(); }, []);

  const apiRequest = async (url, options, errorMessage) => {
    try {
      const response = await fetch(url, options);
      if (!response.ok) {
        const data = await response.json();
        throw new Error(data.message || errorMessage);
      }
      await fetchTransactions();
    } catch (err) {
      setError(err.message);
    }
  };

  const handleAddExpense    = (e) => apiRequest('/api/transactions/expense',    { method: 'POST',   headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(e) }, 'Failed to add expense');
  const handleAddIncome     = (i) => apiRequest('/api/transactions/income',     { method: 'POST',   headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(i) }, 'Failed to add income');
  const handleDeleteExpense = (id) => apiRequest(`/api/transactions/expense/${id}`, { method: 'DELETE' }, 'Failed to delete expense');
  const handleDeleteIncome  = (id) => apiRequest(`/api/transactions/income/${id}`,  { method: 'DELETE' }, 'Failed to delete income');
  const handleUpdateExpense = (id, u) => apiRequest(`/api/transactions/expense/${id}`, { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(u) }, 'Failed to update expense');
  const handleUpdateIncome  = (id, u) => apiRequest(`/api/transactions/income/${id}`,  { method: 'PUT', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(u) }, 'Failed to update income');

  return (
    <div className="app-wrapper">

      {/* ── TOP BAR ── */}
      <header className="topbar">
        <div className="topbar-brand">
          <div className="topbar-brand-icon">
            <i className="ri-coin-line"></i>
          </div>
          <div>
            <h1>Expense Tracker</h1>
            <span className="topbar-subtitle">Manage your finances</span>
          </div>
        </div>
      </header>

      {/* ── BALANCE SUMMARY ── */}
      <BalanceSummary
        totalIncome={totalIncome}
        totalExpense={totalExpense}
        balance={balance}
      />

      {/* ── ADD TRANSACTION FORMS ── */}
      <div className="main-grid">
        <AddIncomeForm  onAddIncome={handleAddIncome} />
        <AddExpenseForm onAddExpense={handleAddExpense} />
      </div>

      {/* ── TRANSACTION LISTS ── */}
      <div className="list-grid">
        <IncomeList
          incomes={incomes}
          onDeleteIncome={handleDeleteIncome}
          onUpdateIncome={handleUpdateIncome}
        />
        <ExpenseList
          expenses={expenses}
          onDeleteExpense={handleDeleteExpense}
          onUpdateExpense={handleUpdateExpense}
        />
      </div>

      {error && <ErrorModal message={error} onClose={() => setError(null)} />}
    </div>
  );
}

export default App;
