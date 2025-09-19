import React from 'react';
import { TrendingUp, TrendingDown } from 'lucide-react';

export function DashboardCard({ 
  variant = 'stats', 
  title, 
  value, 
  change, 
  changeType, 
  icon: Icon, 
  color,
  children 
}) {
  if (variant === 'stats') {
    return (
      <div className="glass-effect rounded-lg border border-white/10 p-6 hover:border-white/20 transition-all">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm font-medium text-text-secondary">{title}</p>
            <p className="text-2xl font-semibold text-text-primary mt-1">{value}</p>
            {change && (
              <div className={`flex items-center gap-1 mt-2 text-sm ${
                changeType === 'positive' ? 'text-success' : 'text-red-400'
              }`}>
                {changeType === 'positive' ? (
                  <TrendingUp className="h-4 w-4" />
                ) : (
                  <TrendingDown className="h-4 w-4" />
                )}
                <span>{change}</span>
                <span className="text-text-secondary">vs last month</span>
              </div>
            )}
          </div>
          <div className={`p-3 rounded-xl bg-gradient-to-br ${color}`}>
            <Icon className="h-6 w-6 text-white" />
          </div>
        </div>
      </div>
    );
  }

  if (variant === 'table') {
    return (
      <div className="glass-effect rounded-lg border border-white/10 overflow-hidden">
        {children}
      </div>
    );
  }

  return (
    <div className="glass-effect rounded-lg border border-white/10 p-6">
      {children}
    </div>
  );
}