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

export interface FlowchartItem {
  id: string;
  title: string;
  images: (string | null)[];
}

export interface HazardRow {
  id: string;
  step: string;
  material: string;
  category: string;
  hazard: string;
  cause: string;
  probability: string;
  severity: string;
  significance: string;
  p1: string;
  p2: string;
  p3: string;
  p4: string;
  result: string; // CCP / Bukan CCP
  action: string;
}

export interface TeamMember {
  id: string;
  role: string;
  name: string;
}

export interface HazardTableData {
  id: string;
  title: string;
  rows: HazardRow[];
}

export interface CCPPlanRow {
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

export interface CCPPlanTableData {
  id: string;
  title: string;
  rows: CCPPlanRow[];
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

export interface P1Row {
  id: string;
  step: string;
  category: string;
  hazard: string;
  source: string;
  prob: string;
  sev: string;
  sig: string;
  control: string;
}

export interface P1Table {
  id: string;
  title: string;
  rows: P1Row[];
}

export interface P2Row {
  id: string;
  step: string;
  category: string;
  hazard: string;
  q1: string;
  q2: string;
  q3: string;
  q4: string;
  isCCP: string;
}

export interface P2Table {
  id: string;
  title: string;
  rows: P2Row[];
}

export interface P3Row {
  id: string;
  ccp: string;
  hazard: string;
  control: string;
  criticalLimit: string;
  monitoringWhat: string;
  monitoringWhere: string;
  monitoringWhen: string;
  monitoringWho: string;
  monitoringHow: string;
  correctiveAction: string;
  verification: string;
  records: string;
}

export interface P3Table {
  id: string;
  title: string;
  rows: P3Row[];
}
