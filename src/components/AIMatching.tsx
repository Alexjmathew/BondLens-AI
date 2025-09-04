import React, { useState, useEffect } from 'react';
import { Bot, Target, TrendingUp, Clock, X, Send, Zap } from 'lucide-react';
import { Bond, AIMatchResult, Investor } from '../types';
import { mockInvestors } from '../data/mockData';

interface AIMatchingProps {
  bond: Bond;
  onClose: () => void;
}

export const AIMatching: React.FC<AIMatchingProps> = ({ bond, onClose }) => {
  const [isAnalyzing, setIsAnalyzing] = useState(true);
  const [matches, setMatches] = useState<AIMatchResult[]>([]);
  const [selectedMatch, setSelectedMatch] = useState<AIMatchResult | null>(null);

  useEffect(() => {
    // Simulate AI analysis
    const timer = setTimeout(() => {
      const results: AIMatchResult[] = mockInvestors.map((investor) => {
        const sectorMatch = investor.preferredSectors.includes(bond.sector);
        const baseScore = Math.random() * 0.4 + (sectorMatch ? 0.6 : 0.2);
        
        return {
          investor,
          matchScore: Math.min(baseScore, 0.95),
          confidence: Math.random() * 0.3 + 0.7,
          reasoning: generateReasoning(investor, bond, sectorMatch),
          suggestedPrice: bond.aiPrice + (Math.random() - 0.5) * 2
        };
      }).sort((a, b) => b.matchScore - a.matchScore);

      setMatches(results);
      setIsAnalyzing(false);
    }, 2500);

    return () => clearTimeout(timer);
  }, [bond]);

  const generateReasoning = (investor: Investor, bond: Bond, sectorMatch: boolean) => {
    const reasons = [];
    if (sectorMatch) reasons.push(`Strong sector alignment (${bond.sector})`);
    if (investor.riskTolerance === 'high' && bond.yield > 8) reasons.push('High yield appetite matches bond profile');
    if (investor.type === 'pension' && bond.duration > 3) reasons.push('Duration matches long-term mandate');
    if (investor.type === 'hedge' && bond.sentiment === 'positive') reasons.push('Positive sentiment aligns with strategy');
    
    return reasons.join(', ') || 'Historical trading patterns suggest interest';
  };

  const formatCurrency = (amount: number) => {
    return `₹${(amount / 10000000).toFixed(1)} Cr`;
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
      <div className="bg-white rounded-lg shadow-xl max-w-4xl w-full mx-4 max-h-[90vh] overflow-y-auto">
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center justify-between">
            <div>
              <h3 className="text-xl font-bold text-gray-900">AI Buyer Matching</h3>
              <p className="text-gray-600">{bond.issuer} - {formatCurrency(bond.faceValue)}</p>
            </div>
            <button onClick={onClose} className="p-2 hover:bg-gray-100 rounded-lg">
              <X className="h-5 w-5 text-gray-500" />
            </button>
          </div>
        </div>

        <div className="p-6">
          {isAnalyzing ? (
            <div className="flex items-center justify-center py-12">
              <div className="text-center">
                <div className="animate-spin mb-4">
                  <Bot className="h-12 w-12 text-blue-600 mx-auto" />
                </div>
                <h4 className="text-lg font-semibold text-gray-900 mb-2">AI Analysis in Progress</h4>
                <p className="text-gray-600">Analyzing investor profiles, market sentiment, and trading patterns...</p>
                <div className="mt-4 space-y-2">
                  <div className="text-sm text-gray-500">• Scanning 10,000+ historical trades</div>
                  <div className="text-sm text-gray-500">• Processing real-time market data</div>
                  <div className="text-sm text-gray-500">• Calculating probability matrices</div>
                </div>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 p-4 rounded-lg border border-blue-200">
                <div className="flex items-center space-x-2 mb-2">
                  <Zap className="h-5 w-5 text-blue-600" />
                  <span className="font-semibold text-blue-800">AI Analysis Complete</span>
                </div>
                <p className="text-sm text-blue-700">
                  Found {matches.length} potential buyers with match scores above 20%. 
                  Top 3 matches show {Math.round(matches.slice(0, 3).reduce((sum, m) => sum + m.matchScore, 0) / 3 * 100)}% average probability.
                </p>
              </div>

              <div className="grid gap-4">
                {matches.slice(0, 5).map((match) => (
                  <div 
                    key={match.investor.id} 
                    className={`p-4 rounded-lg border cursor-pointer transition-all hover:shadow-md ${
                      selectedMatch?.investor.id === match.investor.id 
                        ? 'border-blue-300 bg-blue-50' 
                        : 'border-gray-200 bg-white hover:border-gray-300'
                    }`}
                    onClick={() => setSelectedMatch(match)}
                  >
                    <div className="flex items-center justify-between mb-3">
                      <div>
                        <h4 className="font-semibold text-gray-900">{match.investor.name}</h4>
                        <span className="text-sm text-gray-500 capitalize">{match.investor.type} Fund</span>
                      </div>
                      <div className="text-right">
                        <div className="text-2xl font-bold text-green-600">{Math.round(match.matchScore * 100)}%</div>
                        <div className="text-xs text-gray-500">Match Score</div>
                      </div>
                    </div>

                    <div className="grid grid-cols-3 gap-4 mb-3">
                      <div>
                        <p className="text-xs text-gray-500">Confidence</p>
                        <p className="font-semibold text-gray-700">{Math.round(match.confidence * 100)}%</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Expected Bid</p>
                        <p className="font-semibold text-blue-600">{match.suggestedPrice.toFixed(2)}</p>
                      </div>
                      <div>
                        <p className="text-xs text-gray-500">Risk Profile</p>
                        <p className="font-semibold text-gray-700 capitalize">{match.investor.riskTolerance}</p>
                      </div>
                    </div>

                    <div className="bg-gray-50 p-3 rounded-lg">
                      <p className="text-sm text-gray-700">{match.reasoning}</p>
                    </div>

                    {selectedMatch?.investor.id === match.investor.id && (
                      <div className="mt-4 pt-4 border-t border-gray-200">
                        <div className="flex space-x-3">
                          <button className="flex-1 bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center justify-center space-x-2">
                            <Send className="h-4 w-4" />
                            <span>Send Anonymous Offer</span>
                          </button>
                          <button className="bg-gray-200 text-gray-700 px-4 py-2 rounded-lg hover:bg-gray-300 transition-colors">
                            Schedule Call
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              <div className="bg-gradient-to-r from-yellow-50 to-amber-50 p-4 rounded-lg border border-yellow-200">
                <div className="flex items-center space-x-2 mb-2">
                  <Target className="h-4 w-4 text-yellow-600" />
                  <span className="font-medium text-yellow-800">Pro Tip</span>
                </div>
                <p className="text-sm text-yellow-700">
                  Based on market patterns, Tuesday afternoons show 23% higher acceptance rates for offers in the {bond.sector} sector.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};