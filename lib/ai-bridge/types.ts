export type AiBridgeIntent =
  | "yazmak"
  | "ogrenmek"
  | "hesaplamak"
  | "karsilastirmak"
  | "planlamak"
  | "uretmek";

export type AiBridgeProfileId =
  | "ogrenci"
  | "calisan"
  | "isletme"
  | "gunluk"
  | "tasarim";

export type AiBridgeIntentMeta = {
  id: AiBridgeIntent;
  label: string;
  shortHint: string;
  sampleInput: string;
};

export type AiBridgeChannelSuggestion = {
  name: string;
  href: string;
  reason: string;
  accent: string;
  live: boolean;
};

export type AiBridgeTaskTemplate = {
  id: string;
  title: string;
  intent: AiBridgeIntent;
  profiles: AiBridgeProfileId[];
  keywords: string[];
  sampleInput: string;
  /** Builds a clear, jargon-free Turkish instruction that the user can copy into any AI assistant. */
  taskTemplate: string;
  explanation: string;
  missingFields: string[];
  tips: string[];
  suggestedChannelHref?: string;
  suggestedChannelName?: string;
};

export type AiBridgeTaskResult = {
  templateId: string;
  title: string;
  intent: AiBridgeIntent;
  task: string;
  explanation: string;
  missingFields: string[];
  tips: string[];
  matchedBy: "keyword" | "intent" | "general";
  suggestedChannels: AiBridgeChannelSuggestion[];
};

export type AiBridgeRoadmapStep = {
  id: string;
  stepNumber: number;
  title: string;
  durationLabel: string;
  summary: string;
  sampleTask: string;
  targetHref?: string;
  targetLabel?: string;
};

export type AiBridgeProfileRoadmap = {
  id: AiBridgeProfileId;
  label: string;
  tagline: string;
  description: string;
  steps: AiBridgeRoadmapStep[];
};

// --- Sprint 2: Pure Mathematical & Checklist Calculators ---

export type UnitPriceItemInput = {
  id: string;
  label: string;
  price: number;
  quantity: number;
  unit: "g" | "kg" | "ml" | "L" | "adet";
  packCount?: number;
};

export type UnitPriceComparisonRow = {
  id: string;
  label: string;
  totalBaseUnits: number;
  baseUnitLabel: string;
  unitPrice: number;
  isBestValue: boolean;
  percentMoreExpensive: number;
};

export type UnitPriceComparisonResult = {
  valid: boolean;
  error?: string;
  rows: UnitPriceComparisonRow[];
  bestLabel?: string;
  savingsPercent: number;
  formulaNote: string;
  aiTask: string;
};

export type RoomMaterialMode = "boya" | "seramik" | "parke";

export type RoomMaterialInput = {
  mode: RoomMaterialMode;
  widthMeters: number;
  lengthMeters: number;
  heightMeters: number;
  openingsAreaSqm: number;
  coats: number;
  coverageSqmPerUnit: number;
  wastePercent: number;
  unitLabel: string;
};

export type RoomMaterialResult = {
  valid: boolean;
  error?: string;
  grossAreaSqm: number;
  netAreaSqm: number;
  effectiveAreaSqm: number;
  unitsNeeded: number;
  unitLabel: string;
  formulaNote: string;
  aiTask: string;
};

export type OfficialSourceLink = {
  id: string;
  institution: string;
  title: string;
  url: string;
  verifiedAt: string;
};

export type ChecklistPlannerInput = {
  profileLabel: string;
  checkedIds: string[];
};

export type ChecklistPlannerItem = {
  id: string;
  group: string;
  title: string;
  detail: string;
  required: boolean;
};

export type ExportCostInput = {
  quantity: number;
  unitProductionCost: number;
  packagingTotal: number;
  domesticLogistics: number;
  customsAndDocs: number;
  freightAndInsurance: number;
  targetMarginPercent: number;
  currency: "USD" | "EUR" | "TRY";
};

export type ExportCostResult = {
  valid: boolean;
  error?: string;
  totalFobCost: number;
  totalCifCost: number;
  unitFobCost: number;
  unitCifCost: number;
  suggestedUnitFobPrice: number;
  suggestedUnitCifPrice: number;
  formulaNote: string;
  aiTask: string;
};
