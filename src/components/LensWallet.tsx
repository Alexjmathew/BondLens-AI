import React from 'react';
import { Wallet, TrendingUp, Gift, Lock, Zap, DollarSign } from 'lucide-react';
import { LensTokenData } from '../types';

interface LensWalletProps {
  tokenData: LensTokenData;
}

export const LensWallet: React.FC<LensWalletProps> = ({ tokenData }) => {
  const [stakeAmount, setStakeAmount] = React.useState(1000);

  return (
    <div className="space-y-6">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-900">LENS Token Wallet</h2>
        <div className="flex items-center space-x-2 bg-gradient-to-r from-yellow-50 to-amber-50 px-3 py-1 rounded-lg border border-yellow-200">
          <Zap className="h-4 w-4 text-yellow-600" />
          <span className="text-sm font-medium text-yellow-700">Liquidity Mining Active</span>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-6 rounded-lg border border-blue-200">
          <div className="flex items-center space-x-2 mb-3">
            <Wallet className="h-5 w-5 text-blue-600" />
            <span className="font-medium text-blue-800">Available Balance</span>
          </div>
          <div className="text-3xl font-bold text-blue-900 mb-1">
            {tokenData.balance.toLocaleString()}
          </div>
          <div className="text-sm text-blue-600">LENS Tokens</div>
        </div>

        <div className="bg-gradient-to-br from-purple-50 to-pink-50 p-6 rounded-lg border border-purple-200">
          <div className="flex items-center space-x-2 mb-3">
            <Lock className="h-5 w-5 text-purple-600" />
            <span className="font-medium text-purple-800">Staked Amount</span>
          </div>
          <div className="text-3xl font-bold text-purple-900 mb-1">
            {tokenData.stakedAmount.toLocaleString()}
          </div>
          <div className="text-sm text-purple-600">Earning 12% APY</div>
        </div>

        <div className="bg-gradient-to-br from-green-50 to-emerald-50 p-6 rounded-lg border border-green-200">
          <div className="flex items-center space-x-2 mb-3">
            <Gift className="h-5 w-5 text-green-600" />
            <span className="font-medium text-green-800">Rewards Earned</span>
          </div>
          <div className="text-3xl font-bold text-green-900 mb-1">
            {tokenData.rewardsEarned.toLocaleString()}
          </div>
          <div className="text-sm text-green-600">This Month</div>
        </div>

        <div className="bg-gradient-to-br from-orange-50 to-red-50 p-6 rounded-lg border border-orange-200">
          <div className="flex items-center space-x-2 mb-3">
            <DollarSign className="h-5 w-5 text-orange-600" />
            <span className="font-medium text-orange-800">Fee Discount</span>
          </div>
          <div className="text-3xl font-bold text-orange-900 mb-1">
            {(tokenData.discountRate * 100).toFixed(0)}%
          </div>
          <div className="text-sm text-orange-600">Trading Fees</div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Stake LENS Tokens</h3>
          
          <div className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Amount to Stake
              </label>
              <div className="flex space-x-2">
                <input
                  type="number"
                  value={stakeAmount}
                  onChange={(e) => setStakeAmount(Number(e.target.value))}
                  className="flex-1 border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-purple-500 focus:border-purple-500"
                  max={tokenData.balance}
                />
                <button
                  onClick={() => setStakeAmount(tokenData.balance)}
                  className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-300 transition-colors text-sm"
                >
                  Max
                </button>
              </div>
            </div>

            <div className="bg-purple-50 p-4 rounded-lg border border-purple-200">
              <h4 className="font-semibold text-purple-800 mb-2">Staking Benefits</h4>
              <ul className="text-sm text-purple-700 space-y-1">
                <li>• 12% Annual Percentage Yield (APY)</li>
                <li>• Additional governance voting rights</li>
                <li>• Priority access to new bond listings</li>
                <li>• Enhanced AI insights and analytics</li>
              </ul>
            </div>

            <button className="w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white px-6 py-3 rounded-lg hover:from-purple-700 hover:to-pink-700 transition-all flex items-center justify-center space-x-2">
              <Lock className="h-4 w-4" />
              <span>Stake {stakeAmount.toLocaleString()} LENS</span>
            </button>
          </div>
        </div>

        <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
          <h3 className="text-lg font-semibold text-gray-900 mb-4">Liquidity Mining Opportunities</h3>
          
          <div className="space-y-4">
            <div className="p-4 bg-gradient-to-r from-yellow-50 to-amber-50 rounded-lg border border-yellow-200">
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium text-yellow-800">Active Market Making</span>
                <span className="text-sm font-bold text-yellow-900">+50 LENS/day</span>
              </div>
              <p className="text-sm text-yellow-700">
                Provide liquidity by placing competitive bids and offers
              </p>
              <div className="mt-2 w-full bg-yellow-200 rounded-full h-2">
                <div className="bg-gradient-to-r from-yellow-500 to-amber-600 h-2 rounded-full" style={{width: '65%'}}></div>
              </div>
            </div>

            <div className="p-4 bg-gradient-to-r from-green-50 to-emerald-50 rounded-lg border border-green-200">
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium text-green-800">Trade Completion</span>
                <span className="text-sm font-bold text-green-900">+25 LENS/trade</span>
              </div>
              <p className="text-sm text-green-700">
                Earn tokens for successful bond transactions
              </p>
              <div className="mt-2 w-full bg-green-200 rounded-full h-2">
                <div className="bg-gradient-to-r from-green-500 to-emerald-600 h-2 rounded-full" style={{width: '89%'}}></div>
              </div>
            </div>

            <div className="p-4 bg-gradient-to-r from-blue-50 to-cyan-50 rounded-lg border border-blue-200">
              <div className="flex items-center justify-between mb-2">
                <span className="font-medium text-blue-800">Referral Program</span>
                <span className="text-sm font-bold text-blue-900">+100 LENS/invite</span>
              </div>
              <p className="text-sm text-blue-700">
                Invite institutional investors to the platform
              </p>
              <button className="mt-2 text-sm text-blue-600 hover:text-blue-800 font-medium">
                Generate Referral Link →
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};