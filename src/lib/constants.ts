import { MedicalSpecialty } from '@/types';

export const MEDICAL_SPECIALTIES = [
  { value: MedicalSpecialty.CARDIOLOGY, label: '心臟科', icon: '🫀' },
  { value: MedicalSpecialty.NEUROLOGY, label: '神經科', icon: '🧠' },
  { value: MedicalSpecialty.PSYCHIATRY, label: '精神科', icon: '🧘' },
  { value: MedicalSpecialty.ENDOCRINOLOGY, label: '內分泌科', icon: '🩺' },
  { value: MedicalSpecialty.GASTROENTEROLOGY, label: '腸胃科', icon: '🫃' },
  { value: MedicalSpecialty.PULMONOLOGY, label: '胸腔科', icon: '🫁' },
  { value: MedicalSpecialty.NEPHROLOGY, label: '腎臟科', icon: '🩺' },
  { value: MedicalSpecialty.ONCOLOGY, label: '腫瘤科', icon: '🎗️' },
  { value: MedicalSpecialty.INFECTIOUS_DISEASE, label: '感染科', icon: '🦠' },
  { value: MedicalSpecialty.GENERAL_MEDICINE, label: '一般內科', icon: '👩‍⚕️' },
  { value: MedicalSpecialty.SURGERY, label: '外科', icon: '🔪' },
  { value: MedicalSpecialty.PEDIATRICS, label: '小兒科', icon: '👶' },
  { value: MedicalSpecialty.GERIATRICS, label: '老年科', icon: '👴' },
  { value: MedicalSpecialty.EMERGENCY, label: '急診科', icon: '🚨' }
];

export const COMMON_FREQUENCIES = [
  '每日一次',
  '每日兩次',
  '每日三次',
  '每日四次',
  '每12小時一次',
  '每8小時一次',
  '每6小時一次',
  '需要時服用',
  '睡前服用',
  '飯前服用',
  '飯後服用'
];

export const COMMON_ROUTES = [
  '口服',
  '舌下含服',
  '肌肉注射',
  '靜脈注射',
  '皮下注射',
  '外用',
  '吸入',
  '直腸給藥',
  '經皮給藥'
];

export const SEVERITY_COLORS = {
  low: 'text-green-600 bg-green-50 border-green-200',
  moderate: 'text-yellow-600 bg-yellow-50 border-yellow-200',
  high: 'text-red-600 bg-red-50 border-red-200',
  contraindicated: 'text-red-800 bg-red-100 border-red-300'
};

export const SEVERITY_LABELS = {
  low: '輕微',
  moderate: '中等',
  high: '嚴重',
  contraindicated: '禁忌'
};