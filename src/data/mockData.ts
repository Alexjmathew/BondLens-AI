import { Bond, Investor, Portfolio } from '../types';

export const mockBonds: Bond[] = [
  {
    id: 'TM001',
    issuer: 'Tata Motors Ltd',
    cusip: 'TML240125',
    couponRate: 8.45,
    maturityDate: '2027-01-25',
    faceValue: 100000000, // 10 Crore
    creditRating: 'AA-',
    sector: 'Automotive',
    aiPrice: 102.35,
    lastTradedPrice: 101.80,
    yield: 8.12,
    duration: 2.8,
    volume24h: 2500000,
    sentiment: 'positive',
    fractionalizable: true,
    totalFractions: 100000,
    availableFractions: 75000
  },
  {
    id: 'REL002',
    issuer: 'Reliance Industries Ltd',
    cusip: 'RIL260515',
    couponRate: 7.85,
    maturityDate: '2028-05-15',
    faceValue: 250000000, // 25 Crore
    creditRating: 'AAA',
    sector: 'Oil & Gas',
    aiPrice: 105.20,
    lastTradedPrice: 104.95,
    yield: 7.42,
    duration: 3.2,
    volume24h: 5200000,
    sentiment: 'positive',
    fractionalizable: true,
    totalFractions: 250000,
    availableFractions: 180000
  },
  {
    id: 'HDFC003',
    issuer: 'HDFC Bank Ltd',
    cusip: 'HDB290310',
    couponRate: 7.25,
    maturityDate: '2029-03-10',
    faceValue: 150000000, // 15 Crore
    creditRating: 'AAA',
    sector: 'Banking',
    aiPrice: 99.85,
    lastTradedPrice: 100.20,
    yield: 7.35,
    duration: 4.1,
    volume24h: 1800000,
    sentiment: 'neutral',
    fractionalizable: true,
    totalFractions: 150000,
    availableFractions: 90000
  },
  {
    id: 'ITC004',
    issuer: 'ITC Ltd',
    cusip: 'ITC270820',
    couponRate: 8.10,
    maturityDate: '2026-08-20',
    faceValue: 75000000, // 7.5 Crore
    creditRating: 'AA+',
    sector: 'FMCG',
    aiPrice: 103.15,
    lastTradedPrice: 102.90,
    yield: 7.68,
    duration: 1.9,
    volume24h: 950000,
    sentiment: 'positive',
    fractionalizable: true,
    totalFractions: 75000,
    availableFractions: 45000
  },
  {
    id: 'INFY005',
    issuer: 'Infosys Ltd',
    cusip: 'INFY300630',
    couponRate: 6.95,
    maturityDate: '2030-06-30',
    faceValue: 200000000, // 20 Crore
    creditRating: 'AAA',
    sector: 'IT Services',
    aiPrice: 98.50,
    lastTradedPrice: 98.85,
    yield: 7.15,
    duration: 4.8,
    volume24h: 3100000,
    sentiment: 'neutral',
    fractionalizable: true,
    totalFractions: 200000,
    availableFractions: 120000
  }
];

export const mockInvestors: Investor[] = [
  {
    id: 'PF001',
    name: 'EPFO Pension Fund',
    type: 'pension',
    preferredSectors: ['Banking', 'Infrastructure', 'Government'],
    averageHoldingPeriod: 2160, // 6 years
    riskTolerance: 'low'
  },
  {
    id: 'MF002',
    name: 'SBI Mutual Fund',
    type: 'mutual',
    preferredSectors: ['Banking', 'FMCG', 'IT Services'],
    averageHoldingPeriod: 720, // 2 years
    riskTolerance: 'medium'
  },
  {
    id: 'IC003',
    name: 'LIC of India',
    type: 'insurance',
    preferredSectors: ['Infrastructure', 'Banking', 'Oil & Gas'],
    averageHoldingPeriod: 1800, // 5 years
    riskTolerance: 'low'
  },
  {
    id: 'HF004',
    name: 'Quantum Hedge Fund',
    type: 'hedge',
    preferredSectors: ['Technology', 'Healthcare', 'Automotive'],
    averageHoldingPeriod: 180, // 6 months
    riskTolerance: 'high'
  },
  {
    id: 'BK005',
    name: 'ICICI Bank Treasury',
    type: 'bank',
    preferredSectors: ['Banking', 'FMCG', 'Oil & Gas'],
    averageHoldingPeriod: 365, // 1 year
    riskTolerance: 'medium'
  }
];

export const mockPortfolio: Portfolio = {
  totalValue: 45750000000, // 457.5 Crore
  bondCount: 24,
  averageYield: 7.85,
  duration: 3.2,
  holdings: [
    {
      bondId: 'TM001',
      quantity: 50000000, // 5 Crore
      purchasePrice: 100.00,
      currentValue: 51175000, // Based on AI price
      unrealizedGainLoss: 1175000,
      fractionalized: true,
      fractionsOwned: 50000
    },
    {
      bondId: 'REL002',
      quantity: 100000000, // 10 Crore
      purchasePrice: 103.50,
      currentValue: 105200000,
      unrealizedGainLoss: 1700000,
      fractionalized: false
    },
    {
      bondId: 'HDFC003',
      quantity: 75000000, // 7.5 Crore
      purchasePrice: 101.20,
      currentValue: 74887500,
      unrealizedGainLoss: -1012500,
      fractionalized: true,
      fractionsOwned: 75000
    }
  ]
};