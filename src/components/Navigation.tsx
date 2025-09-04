import React from 'react';
import { BarChart3, Layers, Bot, Wallet, Settings, TrendingUp } from 'lucide-react';

interface NavigationProps {
  activeView: string;
  onViewChange: (view: string) => void;
}

export const Navigation: React.FC<NavigationProps> = ({ activeView, onViewChange }) => {
  const navItems = [
    { id: 'dashboard', name: 'Dashboard', icon: BarChart3 },
    { id: 'marketplace', name: 'Marketplace', icon: TrendingUp },
    { id: 'fractional', name: 'Fractional', icon: Layers },
    { id: 'ai-insights', name: 'AI Insights', icon: Bot },
    { id: 'wallet', name: 'LENS Wallet', icon: Wallet },
    { id: 'settings', name: 'Settings', icon: Settings }
  ];

  return (
    <nav className="bg-white shadow-sm border-r border-gray-200 w-64 min-h-screen">
      <div className="p-6">
        <ul className="space-y-2">
          {navItems.map((item) => (
            <li key={item.id}>
              <button
                onClick={() => onViewChange(item.id)}
                className={`w-full flex items-center space-x-3 px-4 py-3 rounded-lg text-left transition-all ${
                  activeView === item.id
                    ? 'bg-gradient-to-r from-blue-500 to-indigo-600 text-white shadow-md'
                    : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
                }`}
              >
                <item.icon className="h-5 w-5" />
                <span className="font-medium">{item.name}</span>
              </button>
            </li>
          ))}
        </ul>

        <div className="mt-8 p-4 bg-gradient-to-br from-yellow-50 to-amber-50 rounded-lg border border-yellow-200">
          <div className="flex items-center space-x-2 mb-2">
            <Wallet className="h-4 w-4 text-yellow-600" />
            <span className="text-sm font-medium text-yellow-800">Liquidity Mining</span>
          </div>
          <p className="text-xs text-yellow-700 mb-3">
            Earn LENS tokens for providing liquidity and completing trades.
          </p>
          <div className="space-y-2">
            <div className="flex justify-between text-xs">
              <span className="text-yellow-700">Daily Rewards</span>
              <span className="font-semibold text-yellow-800">+125 LENS</span>
            </div>
            <div className="w-full bg-yellow-200 rounded-full h-1">
              <div className="bg-gradient-to-r from-yellow-500 to-amber-600 h-1 rounded-full" style={{width: '78%'}}></div>
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};