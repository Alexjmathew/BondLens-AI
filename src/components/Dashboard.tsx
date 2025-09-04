import React from 'react';
import { TrendingUp, TrendingDown, DollarSign, Clock, Target, Zap } from 'lucide-react';
import { Portfolio } from '../types';

interface DashboardProps {
  portfolio: Portfolio;
}

export const Dashboard: React.FC<DashboardProps> = ({ portfolio }) => {
  const formatCurrency = (amount: number) => {
    return `₹${(amount / 10000000).toFixed(1)} Cr`;
  };

  const formatPercent = (value: number) => {
    return `${value.toFixed(2)}%`;
  };

  const stats = [
    {
      name: 'Total Portfolio Value',
      value: formatCurrency(portfolio.totalValue),
      change: '+2.34%',
      trend: 'up',
      icon: DollarSign,
      color: 'text-green-600'
    },
    {
      name: 'Average Yield',
      value: formatPercent(portfolio.averageYield),
      change: '+0.12%',
      trend: 'up',
      icon: TrendingUp,
      color: 'text-blue-600'
    },
    {
      name: 'Portfolio Duration',
      value: `${portfolio.duration} years`,
      change: '-0.05y',
      trend: 'down',
      icon: Clock,
      color: 'text-purple-600'
    },
    {
      name: 'Active Positions',
      value: portfolio.bondCount.toString(),
      change: '+2 bonds',
      trend: 'up',
      icon: Target,
      color: 'text-indigo-600'
    }
  ];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">Portfolio Overview</h2>
        <div className="flex items-center space-x-2 bg-blue-50 px-3 py-1 rounded-lg">
          <Zap className="h-4 w-4 text-blue-600" />
          <span className="text-sm font-medium text-blue-700">AI Insights Active</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat) => (
          <div key={stat.name} className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 hover:shadow-md transition-shadow">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-2">
                <stat.icon className={`h-5 w-5 ${stat.color}`} />
                <span className="text-sm font-medium text-gray-600">{stat.name}</span>
              </div>
              <div className={`flex items-center space-x-1 text-xs ${
                stat.trend === 'up' ? 'text-green-600' : 'text-red-600'
              }`}>
                {stat.trend === 'up' ? <TrendingUp className="h-3 w-3" /> : <TrendingDown className="h-3 w-3" />}
                <span>{stat.change}</span>
              </div>
            </div>
            <div className="mt-2">
              <div className="text-2xl font-bold text-gray-900">{stat.value}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 bg-white p-6 rounded-lg shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Portfolio Performance</h3>
          <div className="h-64 bg-gradient-to-br from-blue-50 to-indigo-50 rounded-lg flex items-center justify-center">
            <div className="text-center">
              <TrendingUp className="h-12 w-12 text-blue-500 mx-auto mb-2" />
              <p className="text-gray-600">Interactive charts will display real-time</p>
              <p className="text-gray-600">portfolio performance analytics</p>
            </div>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">AI Recommendations</h3>
          <div className="space-y-4">
            <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200">
              <div className="flex items-center space-x-2 mb-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="font-medium text-green-800">High Confidence</span>
              </div>
              <p className="text-sm text-green-700">
                Consider selling TM001 position. AI predicts 85% probability of better opportunities in IT sector bonds within 7 days.
              </p>
            </div>
            
            <div className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg border border-blue-200">
              <div className="flex items-center space-x-2 mb-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span className="font-medium text-blue-800">Opportunity Alert</span>
              </div>
              <p className="text-sm text-blue-700">
                New fractionalized ONGC bond available. Matches your duration preference with 7.9% yield.
              </p>
            </div>

            <div className="p-4 bg-gradient-to-r from-yellow-50 to-amber-50 rounded-lg border border-yellow-200">
              <div className="flex items-center space-x-2 mb-2">
                <div className="w-2 h-2 bg-yellow-500 rounded-full"></div>
                <span className="font-medium text-yellow-800">Risk Monitor</span>
              </div>
              <p className="text-sm text-yellow-700">
                Portfolio concentration risk detected. Consider diversifying across additional sectors.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};