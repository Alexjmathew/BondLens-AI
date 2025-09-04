import React, { useState } from 'react';
import { Bot, Eye, Layers, TrendingUp, Star, Filter } from 'lucide-react';
import { Bond } from '../types';

interface MarketplaceProps {
  bonds: Bond[];
  onViewBond: (bond: Bond) => void;
  onFractionalize: (bond: Bond) => void;
  onFindBuyers: (bond: Bond) => void;
}

export const Marketplace: React.FC<MarketplaceProps> = ({ 
  bonds, 
  onViewBond, 
  onFractionalize, 
  onFindBuyers 
}) => {
  const [sortBy, setSortBy] = useState('aiPrice');
  const [filterSector, setFilterSector] = useState('all');

  const formatCurrency = (amount: number) => {
    return `₹${(amount / 10000000).toFixed(1)} Cr`;
  };

  const filteredBonds = bonds.filter(bond => 
    filterSector === 'all' || bond.sector === filterSector
  );

  const sortedBonds = [...filteredBonds].sort((a, b) => {
    switch (sortBy) {
      case 'yield':
        return b.yield - a.yield;
      case 'aiPrice':
        return b.aiPrice - a.aiPrice;
      case 'volume':
        return b.volume24h - a.volume24h;
      default:
        return 0;
    }
  });

  const getSentimentColor = (sentiment: string) => {
    switch (sentiment) {
      case 'positive': return 'text-green-600 bg-green-50';
      case 'negative': return 'text-red-600 bg-red-50';
      default: return 'text-yellow-600 bg-yellow-50';
    }
  };

  const sectors = ['all', ...Array.from(new Set(bonds.map(bond => bond.sector)))];

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">Bond Marketplace</h2>
        <div className="flex items-center space-x-2 bg-gradient-to-r from-blue-50 to-indigo-50 px-3 py-1 rounded-lg border border-blue-200">
          <Bot className="h-4 w-4 text-blue-600" />
          <span className="text-sm font-medium text-blue-700">AI Pricing Active</span>
        </div>
      </div>

      <div className="bg-white p-4 rounded-lg shadow-sm border border-gray-100">
        <div className="flex flex-wrap gap-4 items-center">
          <div className="flex items-center space-x-2">
            <Filter className="h-4 w-4 text-gray-500" />
            <span className="text-sm font-medium text-gray-700">Filter by:</span>
          </div>
          
          <select
            value={filterSector}
            onChange={(e) => setFilterSector(e.target.value)}
            className="border border-gray-300 rounded-md px-3 py-1 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            {sectors.map(sector => (
              <option key={sector} value={sector}>
                {sector === 'all' ? 'All Sectors' : sector}
              </option>
            ))}
          </select>

          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="border border-gray-300 rounded-md px-3 py-1 text-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
          >
            <option value="aiPrice">Sort by AI Price</option>
            <option value="yield">Sort by Yield</option>
            <option value="volume">Sort by Volume</option>
          </select>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {sortedBonds.map((bond) => (
          <div key={bond.id} className="bg-white p-6 rounded-lg shadow-sm border border-gray-100 hover:shadow-lg transition-all duration-300 hover:border-blue-200">
            <div className="flex justify-between items-start mb-4">
              <div>
                <h3 className="text-lg font-semibold text-gray-900">{bond.issuer}</h3>
                <p className="text-sm text-gray-500">CUSIP: {bond.cusip}</p>
              </div>
              <div className="flex items-center space-x-2">
                <span className={`px-2 py-1 rounded-full text-xs font-medium ${getSentimentColor(bond.sentiment)}`}>
                  {bond.sentiment}
                </span>
                <span className="px-2 py-1 bg-gray-100 text-gray-700 rounded-full text-xs font-medium">
                  {bond.creditRating}
                </span>
              </div>
            </div>

            <div className="grid grid-cols-2 gap-4 mb-4">
              <div>
                <p className="text-xs text-gray-500">AI Lens Price</p>
                <div className="flex items-center space-x-2">
                  <p className="text-lg font-bold text-blue-600">{bond.aiPrice.toFixed(2)}</p>
                  <Bot className="h-4 w-4 text-blue-500" />
                </div>
              </div>
              <div>
                <p className="text-xs text-gray-500">Last Traded</p>
                <p className="text-lg font-semibold text-gray-700">{bond.lastTradedPrice.toFixed(2)}</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Yield</p>
                <p className="text-lg font-semibold text-green-600">{bond.yield.toFixed(2)}%</p>
              </div>
              <div>
                <p className="text-xs text-gray-500">Face Value</p>
                <p className="text-lg font-semibold text-gray-700">{formatCurrency(bond.faceValue)}</p>
              </div>
            </div>

            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-4">
                <div>
                  <p className="text-xs text-gray-500">Sector</p>
                  <p className="text-sm font-medium text-gray-700">{bond.sector}</p>
                </div>
                <div>
                  <p className="text-xs text-gray-500">Maturity</p>
                  <p className="text-sm font-medium text-gray-700">{new Date(bond.maturityDate).toLocaleDateString()}</p>
                </div>
              </div>
              <div className="text-right">
                <p className="text-xs text-gray-500">24h Volume</p>
                <p className="text-sm font-medium text-gray-700">{formatCurrency(bond.volume24h)}</p>
              </div>
            </div>

            {bond.fractionalizable && (
              <div className="mb-4 p-3 bg-gradient-to-r from-purple-50 to-pink-50 rounded-lg border border-purple-200">
                <div className="flex items-center space-x-2 mb-1">
                  <Layers className="h-4 w-4 text-purple-600" />
                  <span className="text-sm font-medium text-purple-800">Fractional Ownership Available</span>
                </div>
                <p className="text-xs text-purple-600">
                  {bond.availableFractions?.toLocaleString()} of {bond.totalFractions?.toLocaleString()} fractions available
                </p>
              </div>
            )}

            <div className="flex space-x-2">
              <button
                onClick={() => onViewBond(bond)}
                className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2"
              >
                <Eye className="h-4 w-4" />
                <span>View Details</span>
              </button>
              
              {bond.fractionalizable && (
                <button
                  onClick={() => onFractionalize(bond)}
                  className="bg-purple-600 text-white px-4 py-2 rounded-lg hover:bg-purple-700 transition-colors flex items-center justify-center"
                >
                  <Layers className="h-4 w-4" />
                </button>
              )}
              
              <button
                onClick={() => onFindBuyers(bond)}
                className="bg-gradient-to-r from-yellow-500 to-amber-600 text-white px-4 py-2 rounded-lg hover:from-yellow-600 hover:to-amber-700 transition-all flex items-center justify-center"
              >
                <Star className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};