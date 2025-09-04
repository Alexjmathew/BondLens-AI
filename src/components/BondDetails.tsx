import React from 'react';
import { X, Bot, TrendingUp, Shield, Clock, DollarSign, BarChart3 } from 'lucide-react';
import { Bond } from '../types';

interface BondDetailsProps {
  bond: Bond;
  onClose: () => void;
}

export const BondDetails: React.FC<BondDetailsProps> = ({ bond, onClose }) => {
  const formatCurrency = (amount: number) => {
    return `₹${(amount / 10000000).toFixed(1)} Cr`;
  };

  const priceDifference = bond.aiPrice - bond.lastTradedPrice;
  const priceDifferencePercent = (priceDifference / bond.lastTradedPrice) * 100;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-2xl font-bold text-gray-900">{bond.issuer}</h3>
              <p className="text-gray-600">CUSIP: {bond.cusip} • {bond.sector}</p>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg">
              <X className="h-5 w-5 text-gray-500" />
            </button>
          </div>
        </div>

        <div className="p-6 space-y-6">
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-4 rounded-lg border border-blue-200">
              <div className="flex items-center space-x-2 mb-2">
                <Bot className="h-5 w-5 text-blue-600" />
                <span className="font-medium text-blue-800">AI Lens Price</span>
              </div>
              <div className="text-2xl font-bold text-blue-900">{bond.aiPrice.toFixed(2)}</div>
              <div className={`text-sm ${priceDifference >= 0 ? 'text-green-600' : 'text-red-600'}`}>
                {priceDifference >= 0 ? '+' : ''}{priceDifference.toFixed(2)} ({priceDifferencePercent.toFixed(1)}%)
              </div>
            </div>

            <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-4 rounded-lg border border-green-200">
              <div className="flex items-center space-x-2 mb-2">
                <TrendingUp className="h-5 w-5 text-green-600" />
                <span className="font-medium text-green-800">Current Yield</span>
              </div>
              <div className="text-2xl font-bold text-green-900">{bond.yield.toFixed(2)}%</div>
              <div className="text-sm text-green-600">Coupon: {bond.couponRate}%</div>
            </div>

            <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-4 rounded-lg border border-purple-200">
              <div className="flex items-center space-x-2 mb-2">
                <Shield className="h-5 w-5 text-purple-600" />
                <span className="font-medium text-purple-800">Credit Rating</span>
              </div>
              <div className="text-2xl font-bold text-purple-900">{bond.creditRating}</div>
              <div className="text-sm text-purple-600">Investment Grade</div>
            </div>

            <div className="bg-gradient-to-br from-orange-50 to-red-50 p-4 rounded-lg border border-orange-200">
              <div className="flex items-center space-x-2 mb-2">
                <Clock className="h-5 w-5 text-orange-600" />
                <span className="font-medium text-orange-800">Duration</span>
              </div>
              <div className="text-2xl font-bold text-orange-900">{bond.duration} yrs</div>
              <div className="text-sm text-orange-600">Modified Duration</div>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
            <div className="lg:col-span-2">
              <h4 className="text-lg font-semibold text-gray-900 mb-4">AI Price Analysis</h4>
              <div className="bg-gray-50 p-6 rounded-lg">
                <div className="h-48 bg-white rounded-lg border border-gray-200 flex items-center justify-center">
                  <div className="text-center">
                    <BarChart3 className="h-12 w-12 text-blue-500 mx-auto mb-2" />
                    <p className="text-gray-600">AI-powered price trend analysis</p>
                    <p className="text-sm text-gray-500">Real-time market sentiment integration</p>
                  </div>
                </div>
                
                <div className="mt-4 grid grid-cols-3 gap-4">
                  <div className="text-center">
                    <div className="text-lg font-bold text-green-600">Bullish</div>
                    <div className="text-xs text-gray-500">Market Sentiment</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-blue-600">7.2%</div>
                    <div className="text-xs text-gray-500">Risk-Free Rate</div>
                  </div>
                  <div className="text-center">
                    <div className="text-lg font-bold text-purple-600">45 bps</div>
                    <div className="text-xs text-gray-500">Credit Spread</div>
                  </div>
                </div>
              </div>
            </div>

            <div>
              <h4 className="text-lg font-semibold text-gray-900 mb-4">Bond Specifications</h4>
              <div className="space-y-4">
                <div className="bg-white p-4 rounded-lg border border-gray-200">
                  <div className="space-y-3">
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Face Value</span>
                      <span className="font-semibold text-gray-900">{formatCurrency(bond.faceValue)}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">Maturity Date</span>
                      <span className="font-semibold text-gray-900">
                        {new Date(bond.maturityDate).toLocaleDateString()}
                      </span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-sm text-gray-600">24h Volume</span>
                      <span className="font-semibold text-gray-900">{formatCurrency(bond.volume24h)}</span>
                    </div>
                  </div>
                </div>

                {bond.fractionalizable && (
                  <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-4 rounded-lg border border-purple-200">
                    <h5 className="font-semibold text-purple-800 mb-2">Fractional Status</h5>
                    <div className="space-y-2">
                      <div className="flex justify-between text-sm">
                        <span className="text-purple-700">Available Fractions</span>
                        <span className="font-semibold text-purple-800">
                          {bond.availableFractions?.toLocaleString()}
                        </span>
                      </div>
                      <div className="flex justify-between text-sm">
                        <span className="text-purple-700">Total Fractions</span>
                        <span className="font-semibold text-purple-800">
                          {bond.totalFractions?.toLocaleString()}
                        </span>
                      </div>
                      <div className="w-full bg-purple-200 rounded-full h-2">
                        <div 
                          className="bg-gradient-to-r from-purple-500 to-pink-600 h-2 rounded-full" 
                          style={{width: `${((bond.totalFractions! - bond.availableFractions!) / bond.totalFractions!) * 100}%`}}
                        ></div>
                      </div>
                    </div>
                  </div>
                )}

                <div className="bg-gray-50 p-4 rounded-lg">
                  <h5 className="font-semibold text-gray-800 mb-2">AI Factors</h5>
                  <div className="space-y-2 text-sm">
                    <div className="flex justify-between">
                      <span className="text-gray-600">CDS Spread</span>
                      <span className="font-medium text-gray-800">+42 bps</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Volatility</span>
                      <span className="font-medium text-gray-800">Low</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-gray-600">Liquidity Score</span>
                      <span className="font-medium text-gray-800">8.5/10</span>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};