import React, { useState } from 'react';
import { Header } from './components/Header';
import { Navigation } from './components/Navigation';
import { Dashboard } from './components/Dashboard';
import { Marketplace } from './components/Marketplace';
import { AIMatching } from './components/AIMatching';
import { FractionalizationModal } from './components/FractionalizationModal';
import { BondDetails } from './components/BondDetails';
import { LensWallet } from './components/LensWallet';
import { mockBonds, mockPortfolio } from './data/mockData';
import { Bond, LensTokenData } from './types';

function App() {
  const [activeView, setActiveView] = useState('dashboard');
  const [selectedBond, setSelectedBond] = useState<Bond | null>(null);
  const [showAIMatching, setShowAIMatching] = useState(false);
  const [showFractionalization, setShowFractionalization] = useState(false);
  const [showBondDetails, setShowBondDetails] = useState(false);

  const user = "Pension Fund Alpha";
  const lensBalance = 15750;

  const mockLensData: LensTokenData = {
    balance: 15750,
    stakedAmount: 8500,
    rewardsEarned: 1250,
    discountRate: 0.25
  };

  const handleViewBond = (bond: Bond) => {
    setSelectedBond(bond);
    setShowBondDetails(true);
  };

  const handleFractionalize = (bond: Bond) => {
    setSelectedBond(bond);
    setShowFractionalization(true);
  };

  const handleFindBuyers = (bond: Bond) => {
    setSelectedBond(bond);
    setShowAIMatching(true);
  };

  const closeModals = () => {
    setShowAIMatching(false);
    setShowFractionalization(false);
    setShowBondDetails(false);
    setSelectedBond(null);
  };

  const renderActiveView = () => {
    switch (activeView) {
      case 'marketplace':
        return (
          <Marketplace
            bonds={mockBonds}
            onViewBond={handleViewBond}
            onFractionalize={handleFractionalize}
            onFindBuyers={handleFindBuyers}
          />
        );
      case 'wallet':
        return <LensWallet tokenData={mockLensData} />;
      case 'ai-insights':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">AI Insights</h2>
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white text-2xl font-bold">AI</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Advanced Analytics Dashboard</h3>
                <p className="text-gray-600 max-w-md mx-auto">
                  Comprehensive AI-driven market analysis, sentiment tracking, and predictive modeling tools
                  for institutional bond trading decisions.
                </p>
              </div>
            </div>
          </div>
        );
      case 'fractional':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Fractional Bonds</h2>
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white text-xl font-bold">F-NFT</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Fractional Bond Trading</h3>
                <p className="text-gray-600 max-w-md mx-auto">
                  Trade fractional ownership of corporate bonds through NFT tokenization,
                  enabling smaller investments and increased market accessibility.
                </p>
              </div>
            </div>
          </div>
        );
      case 'settings':
        return (
          <div className="space-y-6">
            <h2 className="text-2xl font-bold text-gray-900">Settings</h2>
            <div className="bg-white p-6 rounded-lg shadow-sm border border-gray-100">
              <div className="text-center py-12">
                <div className="w-16 h-16 bg-gradient-to-br from-gray-400 to-gray-600 rounded-full flex items-center justify-center mx-auto mb-4">
                  <span className="text-white text-xl font-bold">⚙️</span>
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-2">Platform Configuration</h3>
                <p className="text-gray-600 max-w-md mx-auto">
                  Manage your account preferences, notification settings, and trading parameters.
                </p>
              </div>
            </div>
          </div>
        );
      default:
        return <Dashboard portfolio={mockPortfolio} />;
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      <Header user={user} lensBalance={lensBalance} />
      
      <div className="flex">
        <Navigation activeView={activeView} onViewChange={setActiveView} />
        
        <main className="flex-1 p-6">
          {renderActiveView()}
        </main>
      </div>

      {showAIMatching && selectedBond && (
        <AIMatching bond={selectedBond} onClose={closeModals} />
      )}

      {showFractionalization && selectedBond && (
        <FractionalizationModal bond={selectedBond} onClose={closeModals} />
      )}

      {showBondDetails && selectedBond && (
        <BondDetails bond={selectedBond} onClose={closeModals} />
      )}
    </div>
  );
}

export default App;