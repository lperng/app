import { Drug, MedicalSpecialty } from '@/types';

export const sampleDrugs: Drug[] = [
  // Cardiology
  {
    id: 'drug-001',
    name: 'Atorvastatin',
    nameEn: 'Atorvastatin',
    nameCh: '阿托伐他汀',
    activeIngredient: 'Atorvastatin calcium',
    category: 'Statin',
    specialty: MedicalSpecialty.CARDIOLOGY,
    description: 'HMG-CoA reductase inhibitor for cholesterol management',
    commonDosages: ['10mg', '20mg', '40mg', '80mg'],
    commonFrequencies: ['每日一次', '每日兩次'],
    warnings: ['肝功能監測', '肌肉疼痛'],
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: 'drug-002',
    name: 'Metoprolol',
    nameEn: 'Metoprolol',
    nameCh: '美托洛爾',
    activeIngredient: 'Metoprolol tartrate',
    category: 'Beta-blocker',
    specialty: MedicalSpecialty.CARDIOLOGY,
    description: 'Selective beta-1 adrenergic blocker',
    commonDosages: ['25mg', '50mg', '100mg'],
    commonFrequencies: ['每日兩次', '每日三次'],
    warnings: ['不可突然停藥', '心律監測'],
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: 'drug-003',
    name: 'Lisinopril',
    nameEn: 'Lisinopril',
    nameCh: '賴諾普利',
    activeIngredient: 'Lisinopril',
    category: 'ACE Inhibitor',
    specialty: MedicalSpecialty.CARDIOLOGY,
    description: 'Angiotensin-converting enzyme inhibitor',
    commonDosages: ['5mg', '10mg', '20mg'],
    commonFrequencies: ['每日一次'],
    warnings: ['血壓監測', '腎功能檢查'],
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: 'drug-004',
    name: 'Warfarin',
    nameEn: 'Warfarin',
    nameCh: '華法林',
    activeIngredient: 'Warfarin sodium',
    category: 'Anticoagulant',
    specialty: MedicalSpecialty.CARDIOLOGY,
    description: 'Vitamin K antagonist anticoagulant',
    commonDosages: ['1mg', '2mg', '5mg'],
    commonFrequencies: ['每日一次'],
    warnings: ['INR監測', '出血風險'],
    createdAt: new Date(),
    updatedAt: new Date()
  },

  // Psychiatry
  {
    id: 'drug-005',
    name: 'Sertraline',
    nameEn: 'Sertraline',
    nameCh: '舍曲林',
    activeIngredient: 'Sertraline hydrochloride',
    category: 'SSRI',
    specialty: MedicalSpecialty.PSYCHIATRY,
    description: 'Selective serotonin reuptake inhibitor',
    commonDosages: ['25mg', '50mg', '100mg'],
    commonFrequencies: ['每日一次'],
    warnings: ['血清素症候群', '自殺風險監測'],
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: 'drug-006',
    name: 'Lorazepam',
    nameEn: 'Lorazepam',
    nameCh: '勞拉西泮',
    activeIngredient: 'Lorazepam',
    category: 'Benzodiazepine',
    specialty: MedicalSpecialty.PSYCHIATRY,
    description: 'Short-acting benzodiazepine',
    commonDosages: ['0.5mg', '1mg', '2mg'],
    commonFrequencies: ['每日兩次', '每日三次', '需要時服用'],
    warnings: ['依賴性風險', '呼吸抑制'],
    createdAt: new Date(),
    updatedAt: new Date()
  },

  // Neurology
  {
    id: 'drug-007',
    name: 'Phenytoin',
    nameEn: 'Phenytoin',
    nameCh: '苯妥英',
    activeIngredient: 'Phenytoin sodium',
    category: 'Anticonvulsant',
    specialty: MedicalSpecialty.NEUROLOGY,
    description: 'Sodium channel blocker anticonvulsant',
    commonDosages: ['100mg', '200mg', '300mg'],
    commonFrequencies: ['每日兩次', '每日三次'],
    warnings: ['血中濃度監測', '牙齦增生'],
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: 'drug-008',
    name: 'Levodopa/Carbidopa',
    nameEn: 'Levodopa/Carbidopa',
    nameCh: '左旋多巴/卡比多巴',
    activeIngredient: 'Levodopa, Carbidopa',
    category: 'Dopamine precursor',
    specialty: MedicalSpecialty.NEUROLOGY,
    description: 'Dopamine replacement therapy for Parkinson\'s disease',
    commonDosages: ['25/100mg', '25/250mg'],
    commonFrequencies: ['每日三次', '每日四次'],
    warnings: ['運動障礙', '心律不整'],
    createdAt: new Date(),
    updatedAt: new Date()
  },

  // Endocrinology
  {
    id: 'drug-009',
    name: 'Metformin',
    nameEn: 'Metformin',
    nameCh: '二甲雙胍',
    activeIngredient: 'Metformin hydrochloride',
    category: 'Biguanide',
    specialty: MedicalSpecialty.ENDOCRINOLOGY,
    description: 'First-line treatment for type 2 diabetes',
    commonDosages: ['500mg', '850mg', '1000mg'],
    commonFrequencies: ['每日兩次', '每日三次'],
    warnings: ['腎功能監測', '乳酸中毒風險'],
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: 'drug-010',
    name: 'Insulin Glargine',
    nameEn: 'Insulin Glargine',
    nameCh: '甘精胰島素',
    activeIngredient: 'Insulin glargine',
    category: 'Long-acting insulin',
    specialty: MedicalSpecialty.ENDOCRINOLOGY,
    description: 'Long-acting basal insulin',
    commonDosages: ['10 units', '20 units', '30 units'],
    commonFrequencies: ['每日一次'],
    warnings: ['低血糖監測', '注射部位輪換'],
    createdAt: new Date(),
    updatedAt: new Date()
  },

  // General Medicine
  {
    id: 'drug-011',
    name: 'Aspirin',
    nameEn: 'Aspirin',
    nameCh: '阿司匹林',
    activeIngredient: 'Acetylsalicylic acid',
    category: 'NSAID/Antiplatelet',
    specialty: MedicalSpecialty.GENERAL_MEDICINE,
    description: 'Non-steroidal anti-inflammatory drug and antiplatelet agent',
    commonDosages: ['81mg', '100mg', '325mg'],
    commonFrequencies: ['每日一次'],
    warnings: ['胃腸出血風險', '過敏反應'],
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: 'drug-012',
    name: 'Omeprazole',
    nameEn: 'Omeprazole',
    nameCh: '奧美拉唑',
    activeIngredient: 'Omeprazole',
    category: 'Proton pump inhibitor',
    specialty: MedicalSpecialty.GASTROENTEROLOGY,
    description: 'Proton pump inhibitor for acid suppression',
    commonDosages: ['20mg', '40mg'],
    commonFrequencies: ['每日一次', '每日兩次'],
    warnings: ['長期使用風險', 'B12缺乏'],
    createdAt: new Date(),
    updatedAt: new Date()
  }
];

export const specialtyDrugs = {
  [MedicalSpecialty.CARDIOLOGY]: sampleDrugs.filter(drug => drug.specialty === MedicalSpecialty.CARDIOLOGY),
  [MedicalSpecialty.PSYCHIATRY]: sampleDrugs.filter(drug => drug.specialty === MedicalSpecialty.PSYCHIATRY),
  [MedicalSpecialty.NEUROLOGY]: sampleDrugs.filter(drug => drug.specialty === MedicalSpecialty.NEUROLOGY),
  [MedicalSpecialty.ENDOCRINOLOGY]: sampleDrugs.filter(drug => drug.specialty === MedicalSpecialty.ENDOCRINOLOGY),
  [MedicalSpecialty.GENERAL_MEDICINE]: sampleDrugs.filter(drug => drug.specialty === MedicalSpecialty.GENERAL_MEDICINE),
  [MedicalSpecialty.GASTROENTEROLOGY]: sampleDrugs.filter(drug => drug.specialty === MedicalSpecialty.GASTROENTEROLOGY)
};