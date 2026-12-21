export type TabType = 'systems' | 'calculator' | 'packages' | 'projects' | 'eastlea';

export interface BoQItem {
  itemCode: string;
  component: string;
  specification: string;
  qty: string;
}

export interface SolarPackage {
  id: string;
  name: string;
  badge?: string;
  subtitle: string;
  capacity: string;
  priceUsd: number;
  inverterSpec: string;
  batterySpec: string;
  panelsSpec: string;
  loadSheddingHours: string;
  idealFor: string;
  appliances: string[];
  popular?: boolean;
  mpptVoltageRange: string;
  batteryCycleLife: string;
  switchgearIncluded: string;
  warrantySummary: string;
  boqItems: BoQItem[];
}

export interface ReviewItem {
  id: string;
  initials: string;
  name: string;
  roleOrContext: string;
  badge: string;
  rating: number;
  comment: string;
  outcomeMetric: string;
  system: string;
  location: string;
  date: string;
}

export interface ProjectItem {
  id: string;
  index: string;
  title: string;
  suburb: string;
  category: 'residential' | 'commercial' | 'borehole';
  capacity: string;
  status: string;
  commissionedDate: string;
  description: string;
  beforeAfterMetric: string;
  transferLatency: string;
  dailyYieldKwh: string;
  imageUrl?: string;
  imagePosition?: string;
  schematicType: 'hybrid-8kw' | 'three-phase-10kva' | 'retrofit-5kva' | 'borehole-2kw';
  specs: string[];
}

export interface CalculatorTier {
  id: string;
  tierName: string;
  powerRating: string;
  label: string;
  headline: string;
  description: string;
  recommendedInverter: string;
  recommendedBattery: string;
  recommendedPanels: string;
  coverage: string;
  typicalAppliances: string[];
  estimatedCost: string;
  baseCostUsd: number;
  inverterContinuousWatts: number;
  batteryTotalKwh: number;
  batteryUsableKwh: number;
  pvPeakKw: number;
  defaultGeneratorLitresPerDay: number;
}
