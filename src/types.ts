export interface ProductItem {
  id: string;
  image: string | null;
  name: string;
  unit: string;
  brand: string;
  generalDesc: string;
  composition: string;
  characteristics: string;
  packagingMethod: string;
  labeling: string;
  shelfLife: string;
  storageCondition: string;
  targetConsumer: string;
  usageInstructions: string;
}

export interface ProductCategory {
  id: string;
  title: string;
  products: ProductItem[];
}

export interface HazardItem {
  id: string;
  process: string;
  hazard: string;
  cause: string;
  significance: string;
  action: string;
}

export interface TeamMember {
  id: string;
  role: string;
  name: string;
}

export interface CCPPlanItem {
  id: string;
  step: string;
  hazard: string;
  control: string;
  criticalLimit: string;
  monitoring: string;
  correction: string;
  verification: string;
  documentation: string;
}

export interface HazardIdItem {
  id: string;
  material: string;
  category: string;
  hazard: string;
  source: string;
  probability: string;
  severity: string;
  significance: string;
  control: string;
}

export interface CCPDetItem {
  id: string;
  step: string;
  hazard: string;
  q1: string;
  q2: string;
  q3: string;
  q4: string;
  result: string;
}

export interface TOCItem {
  id: string;
  title: string;
  page: string;
}
