import React, { useState } from 'react';

function AddIncomeForm({ onAddIncome }) {
  const [amount, setAmount]           = useState('');
  const [description, setDescription] = useState('');
  const [category, setCategory]       = useState('Salary');

  const handleSubmit = (e) => {
    e.preventDefault();
    onAddIncome({ amount: parseFloat(amount), description, category });
    setAmount('');
    setDescription('');
    setCategory('Salary');
  };

  return (
    <div className="panel">
      <div className="panel-header">
        <div className="panel-header-icon income">
          <i className="ri-add-line"></i>
        </div>
        <span className="panel-title">Add Income</span>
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
              placeholder="e.g. Monthly salary"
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
              <option value="Salary">Salary</option>
              <option value="Freelance">Freelance</option>
              <option value="Investment">Investment</option>
              <option value="Other">Other</option>
            </select>
          </div>
          <button type="submit" className="btn btn-income">
            <i className="ri-add-circle-line"></i> Add Income
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddIncomeForm;
