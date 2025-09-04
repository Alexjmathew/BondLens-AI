export interface Bond {
  id: string;
  issuer: string;
  cusip: string;
  couponRate: number;
  maturityDate: string;
  faceValue: number;
  creditRating: string;
  sector: string;
  aiPrice: number;
  lastTradedPrice: number;
  yield: number;
  duration: number;
  volume24h: number;
  sentiment: 'positive' | 'neutral' | 'negative';
  fractionalizable: boolean;
  totalFractions?: number;
  availableFractions?: number;
}

export interface Investor {
  id: string;
  name: string;
  type: 'pension' | 'mutual' | 'insurance' | 'hedge' | 'bank';
  matchProbability?: number;
  expectedBidRange?: {
    low: number;
    high: number;
  };
  preferredSectors: string[];
  averageHoldingPeriod: number;
  riskTolerance: 'low' | 'medium' | 'high';
}

export interface Portfolio {
  totalValue: number;
  bondCount: number;
  averageYield: number;
  duration: number;
  holdings: PortfolioHolding[];
}

export interface PortfolioHolding {
  bondId: string;
  quantity: number;
  purchasePrice: number;
  currentValue: number;
  unrealizedGainLoss: number;
  fractionalized?: boolean;
  fractionsOwned?: number;
}

export interface AIMatchResult {
  investor: Investor;
  matchScore: number;
  confidence: number;
  reasoning: string;
  suggestedPrice: number;
}

export interface LensTokenData {
  balance: number;
  stakedAmount: number;
  rewardsEarned: number;
  discountRate: number;
}