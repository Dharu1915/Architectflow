export type ProjectStage =
  | 'overview'
  | 'brief'
  | 'space'
  | 'concept'
  | 'dna'
  | 'design'
  | 'model'
  | 'materials'
  | 'products'
  | 'boq'
  | 'cost'
  | 've'
  | 'procurement'
  | 'negotiation'
  | 'approval'
  | 'presentation'
  | 'execution';

export interface RoomSpace {
  id: string;
  name: string;
  areaSqFt: number;
  doors: number;
  windows: number;
  storagePotential: 'High' | 'Medium' | 'Low';
  aiRecommendation: string;
  furnitureZones: string[];
  electricalPoints: number;
  xPct: number;
  yPct: number;
  wPct: number;
  hPct: number;
}

export interface DesignConcept {
  id: string;
  title: string;
  tagline: string;
  image: string;
  colorPalette: string[];
  materials: string[];
  furnitureStyle: string;
  lightingStyle: string;
  designRationale: string;
}

export interface DesignDNA {
  colors: { name: string; hex: string }[];
  materials: string[];
  furnitureStyle: string;
  lightingTemp: string;
  forms: string;
  active: boolean;
}

export interface HotspotItem {
  id: string;
  label: string;
  category: 'Furniture' | 'Flooring' | 'Lighting' | 'Wall' | 'Decor';
  xPct: number; // percentage position on image
  yPct: number;
  productName: string;
  brand: string;
  price: number;
  unit: string;
  spec: string;
  supplier: string;
  leadTimeDays: number;
  stockStatus: 'In Stock' | 'Low Stock' | 'Made to Order';
  boqStatus: 'Added to BOQ' | 'Pending Spec' | 'Procurement Ready';
  imageUrl?: string;
}

export interface DesignVersion {
  id: string;
  versionLabel: string;
  timestamp: string;
  previewUrl: string;
  changeSummary: string;
  hotspots: HotspotItem[];
}

export interface Model3DAsset {
  id: string;
  name: string;
  category: 'Sofa' | 'Chair' | 'Table' | 'Bed' | 'Cabinet' | 'Lighting' | 'Architectural';
  thumbnailUrl: string;
  format: 'GLTF' | 'USDZ' | 'OBJ';
  fileSize: string;
  sourceImage: string;
  priceEst: number;
}

export interface MaterialItem {
  id: string;
  name: string;
  category: string;
  brand: string;
  finish: string;
  dimensions: string;
  pricePerSqFt: number;
  supplier: string;
  location: string;
  availability: 'In Stock' | 'Lead Time 7 Days' | 'Imported';
  imageUrl: string;
}

export interface ProductItem {
  id: string;
  name: string;
  category: string;
  style: string;
  dimensions: string;
  material: string;
  price: number;
  suppliersCount: number;
  leadTimeDays: number;
  imageUrl: string;
  inProject: boolean;
}

export interface BOQItem {
  id: string;
  roomName: string;
  category: string;
  item: string;
  specification: string;
  quantity: number;
  unit: 'sq.ft' | 'nos' | 'lot' | 'running ft' | 'set';
  unitRate: number;
  amount: number;
  supplier: string;
  status: 'Specified' | 'Procurement Pending' | 'Ordered' | 'Delivered';
  traceableRenderUrl?: string;
}

export interface ValueEngineeringItem {
  id: string;
  boqItemId: string;
  currentName: string;
  currentSpec: string;
  currentPrice: number;
  alternativeName: string;
  alternativeSpec: string;
  alternativePrice: number;
  visualSimilarityPct: number;
  designImpact: 'Low' | 'Medium' | 'High';
  quantity: number;
  unit: string;
  potentialSavings: number;
  applied: boolean;
  rationale: string;
}

export interface SupplierQuote {
  supplierId: string;
  supplierName: string;
  rating: number;
  totalQuoteAmount: number;
  leadTimeDays: number;
  warrantyYears: number;
  moq: string;
  deliveryTerms: string;
  paymentTerms: string;
  isBestValue?: boolean;
}

export interface ProjectInsight {
  id: string;
  type: 'warning' | 'savings' | 'action' | 'success';
  title: string;
  description: string;
  impactValue?: string;
  ctaText?: string;
  stageTarget?: ProjectStage;
}

export interface ClientApprovalRoom {
  roomId: string;
  roomName: string;
  renderUrl: string;
  approved: boolean;
  commentsCount: number;
  latestComment?: string;
  estimatedCost: number;
}

export interface ProjectData {
  id: string;
  name: string;
  subtitle: string;
  location: string;
  areaSqFt: number;
  budget: number;
  currentEstimate: number;
  progressPct: number;
  currentStage: ProjectStage;
  thumbnail: string;
  brief: {
    projectType: string;
    area: string;
    location: string;
    clientProfile: string;
    designStyle: string;
    colorPalette: string[];
    keyRequirements: string[];
    aiAnalysis: string;
    confirmed: boolean;
  };
  spaces: RoomSpace[];
  concepts: DesignConcept[];
  selectedConceptId: string;
  designDna: DesignDNA;
  activeRoom: string;
  roomsRenderMap: Record<string, string>;
  hotspotsByRoom: Record<string, HotspotItem[]>;
  versions: DesignVersion[];
  boqItems: BOQItem[];
  veItems: ValueEngineeringItem[];
  quotes: SupplierQuote[];
  clientApprovals: ClientApprovalRoom[];
  insights: ProjectInsight[];
}
