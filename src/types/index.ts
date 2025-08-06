// Core types for the drug interaction application

export interface Drug {
  id: string;
  name: string;
  nameEn: string;
  nameCh: string;
  activeIngredient: string;
  category: string;
  specialty: MedicalSpecialty;
  description?: string;
  commonDosages: string[];
  commonFrequencies: string[];
  warnings?: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface DrugInteraction {
  id: string;
  drug1Id: string;
  drug2Id: string;
  interactionType: InteractionType;
  severity: SeverityLevel;
  description: string;
  mechanism?: string;
  clinicalSignificance: string;
  recommendation: string;
  references?: string[];
  createdAt: Date;
  updatedAt: Date;
}

export interface Prescription {
  id: string;
  patientId?: string;
  specialty: MedicalSpecialty;
  medications: PrescriptionMedication[];
  notes?: string;
  createdAt: Date;
  updatedAt: Date;
}

export interface PrescriptionMedication {
  id: string;
  prescriptionId: string;
  drugId: string;
  drug: Drug;
  dosage: string;
  frequency: string;
  route: string;
  duration: number; // days
  instructions?: string;
  startDate?: Date;
  endDate?: Date;
}

export interface InteractionAnalysis {
  prescriptionId: string;
  interactions: DetectedInteraction[];
  recommendations: Recommendation[];
  overallRiskLevel: SeverityLevel;
  analysisDate: Date;
}

export interface DetectedInteraction {
  interaction: DrugInteraction;
  drug1: Drug;
  drug2: Drug;
  medication1: PrescriptionMedication;
  medication2: PrescriptionMedication;
  severity: SeverityLevel;
  description: string;
  recommendation: string;
}

export interface Recommendation {
  id: string;
  type: RecommendationType;
  priority: Priority;
  title: string;
  description: string;
  action: string;
  drugIds?: string[];
  medicationIds?: string[];
}

// Enums
export enum MedicalSpecialty {
  CARDIOLOGY = 'cardiology',
  NEUROLOGY = 'neurology',
  PSYCHIATRY = 'psychiatry',
  ENDOCRINOLOGY = 'endocrinology',
  GASTROENTEROLOGY = 'gastroenterology',
  PULMONOLOGY = 'pulmonology',
  NEPHROLOGY = 'nephrology',
  ONCOLOGY = 'oncology',
  INFECTIOUS_DISEASE = 'infectious_disease',
  GENERAL_MEDICINE = 'general_medicine',
  SURGERY = 'surgery',
  PEDIATRICS = 'pediatrics',
  GERIATRICS = 'geriatrics',
  EMERGENCY = 'emergency'
}

export enum InteractionType {
  PHARMACOKINETIC = 'pharmacokinetic',
  PHARMACODYNAMIC = 'pharmacodynamic',
  SYNERGISTIC = 'synergistic',
  ANTAGONISTIC = 'antagonistic',
  DUPLICATE_THERAPY = 'duplicate_therapy'
}

export enum SeverityLevel {
  LOW = 'low',
  MODERATE = 'moderate',
  HIGH = 'high',
  CONTRAINDICATED = 'contraindicated'
}

export enum RecommendationType {
  DOSE_ADJUSTMENT = 'dose_adjustment',
  TIMING_MODIFICATION = 'timing_modification',
  MONITORING_REQUIRED = 'monitoring_required',
  ALTERNATIVE_DRUG = 'alternative_drug',
  DISCONTINUE = 'discontinue',
  CONTRAINDICATION_WARNING = 'contraindication_warning'
}

export enum Priority {
  LOW = 'low',
  MEDIUM = 'medium',
  HIGH = 'high',
  CRITICAL = 'critical'
}

// Form types
export interface PrescriptionFormData {
  specialty: MedicalSpecialty;
  medications: MedicationFormData[];
  notes?: string;
}

export interface MedicationFormData {
  drugId: string;
  drugName: string;
  dosage: string;
  frequency: string;
  route: string;
  duration: number;
  instructions?: string;
}

// API response types
export interface ApiResponse<T> {
  success: boolean;
  data?: T;
  error?: string;
  message?: string;
}

export interface DrugSearchResult {
  drugs: Drug[];
  total: number;
  page: number;
  limit: number;
}

export interface InteractionCheckResult {
  analysis: InteractionAnalysis;
  hasInteractions: boolean;
  highRiskInteractions: number;
  moderateRiskInteractions: number;
  lowRiskInteractions: number;
}