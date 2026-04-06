import React from 'react';
import {
  Chart as ChartJS,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Title,
  Tooltip,
  Legend,
  Filler,
  BarElement
} from 'chart.js';
import { Line, Bar } from 'react-chartjs-2';

ChartJS.register(
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  BarElement,
  Title,
  Tooltip,
  Legend,
  Filler
);

const DashboardChart = ({ incomes, expenses }) => {
  // Simple monthly aggregation (for demo purposes)
  // In a real app, this would be grouped by date from the DB
  const labels = ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun'];
  
  const chartData = {
    labels,
    datasets: [
      {
        label: 'Income',
        data: [1200, 1900, 3000, 2500, 2000, 3100], // Mock historical data
        borderColor: '#10b981',
        backgroundColor: 'rgba(16, 185, 129, 0.1)',
        fill: true,
        tension: 0.4,
      },
      {
        label: 'Expenses',
        data: [1000, 1500, 2200, 1800, 2400, 2100], // Mock historical data
        borderColor: '#ef4444',
        backgroundColor: 'rgba(239, 68, 68, 0.1)',
        fill: true,
        tension: 0.4,
      }
    ],
  };

  const options = {
    responsive: true,
    plugins: {
      legend: {
        position: 'top',
        labels: {
          font: { family: 'Outfit', size: 12 },
          usePointStyle: true,
        }
      },
    },
    scales: {
      y: {
        beginAtZero: true,
        grid: { color: '#f1f5f9' },
        ticks: { font: { family: 'Outfit' } }
      },
      x: {
        grid: { display: false },
        ticks: { font: { family: 'Outfit' } }
      }
    }
  };

  return (
    <div className="glass-card animate-fade-in" style={{ height: '350px' }}>
      <div className="card-title">
        <span>Overview</span>
        <i className="ri-line-chart-line" style={{ color: 'var(--primary)' }}></i>
      </div>
      <div style={{ position: 'relative', height: '280px' }}>
        <Line data={chartData} options={options} />
      </div>
    </div>
  );
};

export default DashboardChart;
