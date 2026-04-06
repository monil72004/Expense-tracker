import React, { useState } from 'react';

function AddExpenseForm({ onAddExpense }) {
  const [amount, setAmount]           = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory]       = useState('Food');

  const handleSubmit = (e) => {
    e.preventDefault();
    onAddExpense({ amount: parseFloat(amount), description, category });
    setAmount('');
    setDescription('');
    setCategory('Food');
  };

  return (
    <div className="panel">
      <div className="panel-header">
        <div className="panel-header-icon expense">
          <i className="ri-subtract-line"></i>
        </div>
        <span className="panel-title">Add Expense</span>
      </div>
      <div className="panel-body">
        <form onSubmit={handleSubmit}>
          <div className="form-field">
            <label className="form-label">Amount (₹)</label>
            <input
              type="number"
              step="0.01"
              min="0"
              className="form-control"
              placeholder="0.00"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              required
            />
          </div>
          <div className="form-field">
            <label className="form-label">Description</label>
            <input
              type="text"
              className="form-control"
              placeholder="e.g. Grocery shopping"
              value={description}
              onChange={(e) => setDescription(e.target.value)}
              required
            />
          </div>
          <div className="form-field">
            <label className="form-label">Category</label>
            <select
              className="form-control"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
              required
            >
              <option value="Food">Food</option>
              <option value="Transportation">Transportation</option>
              <option value="Utilities">Utilities</option>
              <option value="Entertainment">Entertainment</option>
              <option value="Other">Other</option>
            </select>
          </div>
          <button type="submit" className="btn btn-expense">
            <i className="ri-subtract-fill"></i> Add Expense
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddExpenseForm;
