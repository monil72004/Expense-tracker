import React, { useState } from 'react';

const CATEGORY_ICONS = {
  Food:           'ri-restaurant-2-line',
  Transportation: 'ri-car-line',
  Utilities:      'ri-lightbulb-flash-line',
  Entertainment:  'ri-film-line',
  Other:          'ri-more-2-line',
};

function ExpenseList({ expenses, onDeleteExpense, onUpdateExpense }) {
  const [editId, setEditId]               = useState(null);
  const [editAmount, setEditAmount]       = useState('');
  const [editDesc, setEditDesc]           = useState('');
  const [editCategory, setEditCategory]   = useState('');

  const startEdit = (item) => {
    setEditId(item._id);
    setEditAmount(item.amount);
    setEditDesc(item.description);
    setEditCategory(item.category);
  };

  const cancelEdit = () => {
    setEditId(null);
    setEditAmount('');
    setEditDesc('');
    setEditCategory('');
  };

  const saveEdit = () => {
    onUpdateExpense(editId, {
      amount: parseFloat(editAmount),
      description: editDesc,
      category: editCategory,
    });
    cancelEdit();
  };

  return (
    <div className="panel">
      <div className="panel-header">
        <div className="panel-header-icon expense">
          <i className="ri-arrow-down-circle-line"></i>
        </div>
        <span className="panel-title">Expenses</span>
      </div>
      <div className="panel-body">
        {expenses.length === 0 ? (
          <div className="tx-empty">
            <i className="ri-inbox-line" style={{ fontSize: 28, display: 'block', marginBottom: 8 }}></i>
            No expenses recorded yet
          </div>
        ) : (
          <ul className="tx-list">
            {expenses.map((item) => (
              <li key={item._id} className="tx-item">
                {editId === item._id ? (
                  <div className="inline-edit">
                    <input
                      type="number"
                      className="form-control"
                      value={editAmount}
                      onChange={(e) => setEditAmount(e.target.value)}
                      placeholder="Amount"
                    />
                    <input
                      type="text"
                      className="form-control"
                      value={editDesc}
                      onChange={(e) => setEditDesc(e.target.value)}
                      placeholder="Description"
                    />
                    <select
                      className="form-control"
                      value={editCategory}
                      onChange={(e) => setEditCategory(e.target.value)}
                    >
                      <option value="Food">Food</option>
                      <option value="Transportation">Transportation</option>
                      <option value="Utilities">Utilities</option>
                      <option value="Entertainment">Entertainment</option>
                      <option value="Other">Other</option>
                    </select>
                    <div className="inline-edit-actions">
                      <button className="btn-save" onClick={saveEdit}>Save</button>
                      <button className="btn-cancel" onClick={cancelEdit}>Cancel</button>
                    </div>
                  </div>
                ) : (
                  <>
                    <div className="tx-icon expense">
                      <i className={CATEGORY_ICONS[item.category] || 'ri-shopping-bag-line'}></i>
                    </div>
                    <div className="tx-info">
                      <div className="tx-desc">{item.description}</div>
                      <div className="tx-meta">
                        {item.category} &middot; {new Date(item.date).toLocaleDateString('en-IN', { day: 'numeric', month: 'short', year: 'numeric' })}
                      </div>
                    </div>
                    <div className="tx-amount expense">
                      -₹{item.amount.toLocaleString('en-IN', { minimumFractionDigits: 2 })}
                    </div>
                    <div className="tx-actions">
                      <button className="btn-icon" title="Edit" onClick={() => startEdit(item)}>
                        <i className="ri-pencil-line"></i>
                      </button>
                      <button
                        className="btn-icon danger"
                        title="Delete"
                        onClick={() => window.confirm('Delete this expense entry?') && onDeleteExpense(item._id)}
                      >
                        <i className="ri-delete-bin-line"></i>
                      </button>
                    </div>
                  </>
                )}
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  );
}

export default ExpenseList;
