import React from 'react';

function BalanceSummary({ totalIncome, totalExpense, balance }) {
  const fmt = (n) =>
    '₹' + Math.abs(n).toLocaleString('en-IN', { minimumFractionDigits: 2 });

  return (
    <div className="stats-grid">

      <div className="stat-card">
        <div className="stat-card-icon income">
          <i className="ri-arrow-up-circle-line"></i>
        </div>
        <div className="stat-card-body">
          <div className="stat-card-label">Total Income</div>
          <div className="stat-card-amount is-positive">{fmt(totalIncome)}</div>
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-card-icon expense">
          <i className="ri-arrow-down-circle-line"></i>
        </div>
        <div className="stat-card-body">
          <div className="stat-card-label">Total Expenses</div>
          <div className="stat-card-amount is-negative">{fmt(totalExpense)}</div>
        </div>
      </div>

      <div className="stat-card">
        <div className="stat-card-icon balance">
          <i className="ri-wallet-3-line"></i>
        </div>
        <div className="stat-card-body">
          <div className="stat-card-label">Net Balance</div>
          <div className={`stat-card-amount ${balance < 0 ? 'is-negative' : 'is-positive'}`}>
            {balance < 0 ? '-' : ''}{fmt(balance)}
          </div>
        </div>
      </div>

    </div>
  );
}

export default BalanceSummary;
