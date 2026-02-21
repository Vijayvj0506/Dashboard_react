import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

const StatCard = ({ title, value, percentage, trend, bgColor }) => {
  return (
    <div className="card stat-card h-100" style={{ backgroundColor: bgColor }}>
      <div className="card-body p-1">
        <p className="text-secondary small mb-2">{title}</p>
        <div className="d-flex align-items-center justify-content-between">
          <h3 className="fw-bold mb-0">{value}</h3>
          <span className={`small d-flex align-items-center ${trend === 'up' ? 'text-success' : 'text-danger'}`}>
            {trend === 'up' ? <TrendingUp size={14} className="me-1"/> : <TrendingDown size={14} className="me-1"/>}
            {percentage}
          </span>
        </div>
      </div>
    </div>
  );
};

export default StatCard;