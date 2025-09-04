import React, { useState } from 'react';
import { Layers, X, Coins, Shield, Clock, CheckCircle2 } from 'lucide-react';
import { Bond } from '../types';

interface FractionalizationModalProps {
  bond: Bond;
  onClose: () => void;
}

export const FractionalizationModal: React.FC<FractionalizationModalProps> = ({ bond, onClose }) => {
  const [step, setStep] = useState(1);
  const [fractionSize, setFractionSize] = useState(1000);
  const [isProcessing, setIsProcessing] = useState(false);

  const formatCurrency = (amount: number) => {
    return `₹${(amount / 10000000).toFixed(1)} Cr`;
  };

  const totalFractions = Math.floor(bond.faceValue / fractionSize);
  const costPerFraction = fractionSize;

  const handleFractionalize = () => {
    setIsProcessing(true);
    setTimeout(() => {
      setIsProcessing(false);
      setStep(3);
    }, 3000);
  };

  const steps = [
    { id: 1, name: 'Configure', icon: Layers },
    { id: 2, name: 'Process', icon: Coins },
    { id: 3, name: 'Complete', icon: CheckCircle2 }
  ];

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-2xl w-full mx-4">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-bold text-gray-900">Fractionalize Bond</h3>
              <p className="text-gray-600">{bond.issuer} - {formatCurrency(bond.faceValue)}</p>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg">
              <X className="h-5 w-5 text-gray-500" />
            </button>
          </div>

          <div className="mt-4">
            <nav aria-label="Progress">
              <ol className="flex items-center">
                {steps.map((stepItem, stepIdx) => (
                  <li key={stepItem.name} className={`${stepIdx !== steps.length - 1 ? 'pr-8 sm:pr-20' : ''} relative`}>
                    <div className="flex items-center">
                      <div className={`flex items-center justify-center w-8 h-8 rounded-full ${
                        step >= stepItem.id ? 'bg-blue-600 text-white' : 'bg-gray-300 text-gray-500'
                      }`}>
                        <stepItem.icon className="w-4 h-4" />
                      </div>
                      <span className={`ml-2 text-sm font-medium ${
                        step >= stepItem.id ? 'text-gray-900' : 'text-gray-500'
                      }`}>
                        {stepItem.name}
                      </span>
                    </div>
                    {stepIdx !== steps.length - 1 && (
                      <div className="absolute top-4 left-4 -ml-px mt-0.5 h-full w-0.5 bg-gray-300" aria-hidden="true" />
                    )}
                  </li>
                ))}
              </ol>
            </nav>
          </div>
        </div>

        <div className="p-6">
          {step === 1 && (
            <div className="space-y-6">
              <div className="bg-blue-50 p-4 rounded-lg border border-blue-200">
                <h4 className="font-semibold text-blue-900 mb-2">Fractionalization Benefits</h4>
                <ul className="text-sm text-blue-700 space-y-1">
                  <li>• Lower entry barriers for retail investors</li>
                  <li>• Increased liquidity through smaller denomination trading</li>
                  <li>• Automated dividend distribution via smart contracts</li>
                  <li>• Enhanced price discovery through more market participants</li>
                </ul>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Fraction Size (₹)
                </label>
                <div className="grid grid-cols-3 gap-2 mb-4">
                  {[1000, 5000, 10000].map((size) => (
                    <button
                      key={size}
                      onClick={() => setFractionSize(size)}
                      className={`p-3 rounded-lg border text-center transition-all ${
                        fractionSize === size
                          ? 'border-blue-500 bg-blue-50 text-blue-700'
                          : 'border-gray-300 hover:border-gray-400'
                      }`}
                    >
                      <div className="font-bold">₹{size.toLocaleString()}</div>
                      <div className="text-xs text-gray-500">{Math.floor(bond.faceValue / size).toLocaleString()} fractions</div>
                    </button>
                  ))}
                </div>
                <input
                  type="number"
                  value={fractionSize}
                  onChange={(e) => setFractionSize(Number(e.target.value))}
                  className="w-full border border-gray-300 rounded-lg px-3 py-2 focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  min="100"
                  step="100"
                />
              </div>

              <div className="bg-gray-50 p-4 rounded-lg">
                <h4 className="font-semibold text-gray-900 mb-3">Fractionalization Summary</h4>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <p className="text-sm text-gray-600">Total Fractions</p>
                    <p className="font-bold text-gray-900">{totalFractions.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Cost per Fraction</p>
                    <p className="font-bold text-gray-900">₹{costPerFraction.toLocaleString()}</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Gas Fee (Est.)</p>
                    <p className="font-bold text-gray-900">₹2,500</p>
                  </div>
                  <div>
                    <p className="text-sm text-gray-600">Processing Time</p>
                    <p className="font-bold text-gray-900">~3 minutes</p>
                  </div>
                </div>
              </div>

              <button
                onClick={() => setStep(2)}
                className="w-full bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2"
              >
                <Layers className="h-5 w-5" />
                <span>Create Fractional NFTs</span>
              </button>
            </div>
          )}

          {step === 2 && (
            <div className="text-center py-8">
              <div className="mb-6">
                {!isProcessing ? (
                  <div className="space-y-4">
                    <Shield className="h-16 w-16 text-blue-600 mx-auto" />
                    <h4 className="text-lg font-semibold text-gray-900">Ready to Deploy Smart Contract</h4>
                    <p className="text-gray-600 max-w-md mx-auto">
                      This will create {totalFractions.toLocaleString()} fractional NFTs on the blockchain. 
                      Each NFT will represent proportional ownership and cash flow rights.
                    </p>
                    <button
                      onClick={handleFractionalize}
                      className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-8 py-3 rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all"
                    >
                      Deploy Smart Contract
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4">
                    <div className="animate-pulse">
                      <Coins className="h-16 w-16 text-blue-600 mx-auto" />
                    </div>
                    <h4 className="text-lg font-semibold text-gray-900">Processing Fractionalization</h4>
                    <div className="space-y-2 text-sm text-gray-600">
                      <div>• Deploying smart contract to blockchain...</div>
                      <div>• Creating {totalFractions.toLocaleString()} fractional NFTs...</div>
                      <div>• Setting up automated payment distribution...</div>
                      <div>• Registering with compliance framework...</div>
                    </div>
                    <div className="w-64 mx-auto bg-gray-200 rounded-full h-2">
                      <div className="bg-gradient-to-r from-blue-600 to-indigo-600 h-2 rounded-full animate-pulse" style={{width: '75%'}}></div>
                    </div>
                  </div>
                )}
              </div>
            </div>
          )}

          {step === 3 && (
            <div className="text-center py-8">
              <CheckCircle2 className="h-16 w-16 text-green-600 mx-auto mb-4" />
              <h4 className="text-lg font-semibold text-gray-900 mb-2">Fractionalization Complete!</h4>
              <p className="text-gray-600 mb-6">
                Successfully created {totalFractions.toLocaleString()} fractional NFTs. 
                Your bond is now available for fractional trading.
              </p>

              <div className="bg-green-50 p-4 rounded-lg border border-green-200 mb-6">
                <h5 className="font-semibold text-green-800 mb-2">Smart Contract Details</h5>
                <div className="text-sm text-green-700 space-y-1">
                  <p>Contract Address: 0x742d35Cc...8f91eA</p>
                  <p>Token Standard: ERC-1155 (Multi-Token)</p>
                  <p>Total Supply: {totalFractions.toLocaleString()} F-NFTs</p>
                  <p>Minimum Trade Size: ₹{costPerFraction.toLocaleString()}</p>
                </div>
              </div>

              <div className="flex space-x-3">
                <button 
                  onClick={onClose}
                  className="flex-1 bg-gray-200 text-gray-700 px-6 py-3 rounded-lg hover:bg-gray-300 transition-colors"
                >
                  Close
                </button>
                <button className="flex-1 bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors">
                  List on Secondary Market
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};