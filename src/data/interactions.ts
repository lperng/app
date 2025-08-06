import { DrugInteraction, InteractionType, SeverityLevel } from '@/types';

export const drugInteractions: DrugInteraction[] = [
  {
    id: 'interaction-001',
    drug1Id: 'drug-004', // Warfarin
    drug2Id: 'drug-011', // Aspirin
    interactionType: InteractionType.PHARMACODYNAMIC,
    severity: SeverityLevel.HIGH,
    description: '華法林與阿司匹林併用會顯著增加出血風險',
    mechanism: '兩藥物均具抗凝血作用，合併使用產生協同效應',
    clinicalSignificance: '嚴重出血併發症風險增加2-3倍',
    recommendation: '避免併用，如必須使用需密切監測INR值及出血症狀',
    references: ['Circulation 2019;139:e1082-e1143'],
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: 'interaction-002',
    drug1Id: 'drug-001', // Atorvastatin
    drug2Id: 'drug-007', // Phenytoin
    interactionType: InteractionType.PHARMACOKINETIC,
    severity: SeverityLevel.MODERATE,
    description: '苯妥英會誘導CYP3A4酶，降低阿托伐他汀血中濃度',
    mechanism: 'CYP3A4酶誘導作用，加速他汀類藥物代謝',
    clinicalSignificance: '降膽固醇療效可能降低30-50%',
    recommendation: '考慮增加他汀劑量或選擇不受CYP3A4影響的替代藥物',
    references: ['Clinical Pharmacokinetics 2018;57:1403-1420'],
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: 'interaction-003',
    drug1Id: 'drug-005', // Sertraline
    drug2Id: 'drug-006', // Lorazepam
    interactionType: InteractionType.PHARMACODYNAMIC,
    severity: SeverityLevel.MODERATE,
    description: 'SSRI與苯二氮平類藥物併用可能增加鎮靜作用',
    mechanism: '中樞神經系統抑制作用的協同效應',
    clinicalSignificance: '增加跌倒風險，特別是老年患者',
    recommendation: '從最低劑量開始，密切監測患者意識狀態及平衡功能',
    references: ['Journal of Clinical Psychiatry 2020;81:19r13166'],
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: 'interaction-004',
    drug1Id: 'drug-009', // Metformin
    drug2Id: 'drug-003', // Lisinopril
    interactionType: InteractionType.PHARMACODYNAMIC,
    severity: SeverityLevel.LOW,
    description: 'ACE抑制劑可能增強二甲雙胍的降血糖效果',
    mechanism: '改善胰島素敏感性，增強降血糖效果',
    clinicalSignificance: '輕微增加低血糖風險',
    recommendation: '定期監測血糖，必要時調整劑量',
    references: ['Diabetes Care 2019;42:1538-1548'],
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: 'interaction-005',
    drug1Id: 'drug-002', // Metoprolol
    drug2Id: 'drug-010', // Insulin Glargine
    interactionType: InteractionType.PHARMACODYNAMIC,
    severity: SeverityLevel.MODERATE,
    description: 'β阻滯劑可能掩蔽低血糖症狀',
    mechanism: '阻斷交感神經反應，減少低血糖警告症狀',
    clinicalSignificance: '延遲低血糖識別，增加嚴重低血糖風險',
    recommendation: '加強血糖監測，教導患者識別非典型低血糖症狀',
    references: ['Diabetes Care 2021;44:1372-1379'],
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: 'interaction-006',
    drug1Id: 'drug-007', // Phenytoin
    drug2Id: 'drug-008', // Levodopa/Carbidopa
    interactionType: InteractionType.PHARMACOKINETIC,
    severity: SeverityLevel.MODERATE,
    description: '苯妥英可能降低左旋多巴的療效',
    mechanism: '影響左旋多巴的吸收和代謝',
    clinicalSignificance: '帕金森症狀控制可能惡化',
    recommendation: '監測運動症狀，必要時調整左旋多巴劑量',
    references: ['Movement Disorders 2019;34:1299-1311'],
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: 'interaction-007',
    drug1Id: 'drug-012', // Omeprazole
    drug2Id: 'drug-001', // Atorvastatin
    interactionType: InteractionType.PHARMACOKINETIC,
    severity: SeverityLevel.LOW,
    description: '質子泵抑制劑可能輕微影響他汀類藥物吸收',
    mechanism: '胃酸減少影響藥物溶解度',
    clinicalSignificance: '輕微降低他汀類藥物血中濃度',
    recommendation: '定期監測膽固醇水平，必要時調整劑量',
    references: ['Clinical Pharmacology & Therapeutics 2020;107:1234-1241'],
    createdAt: new Date(),
    updatedAt: new Date()
  },
  {
    id: 'interaction-008',
    drug1Id: 'drug-004', // Warfarin
    drug2Id: 'drug-012', // Omeprazole
    interactionType: InteractionType.PHARMACOKINETIC,
    severity: SeverityLevel.MODERATE,
    description: '奧美拉唑抑制CYP2C19，可能增加華法林血中濃度',
    mechanism: 'CYP2C19酶抑制作用，減少華法林代謝',
    clinicalSignificance: '抗凝血效果增強，出血風險增加',
    recommendation: '密切監測INR值，必要時調整華法林劑量',
    references: ['Clinical Pharmacokinetics 2018;57:923-942'],
    createdAt: new Date(),
    updatedAt: new Date()
  }
];

// Helper functions to find interactions
export const findInteractions = (drugIds: string[]): DrugInteraction[] => {
  const interactions: DrugInteraction[] = [];
  
  for (let i = 0; i < drugIds.length; i++) {
    for (let j = i + 1; j < drugIds.length; j++) {
      const interaction = drugInteractions.find(
        (int) =>
          (int.drug1Id === drugIds[i] && int.drug2Id === drugIds[j]) ||
          (int.drug1Id === drugIds[j] && int.drug2Id === drugIds[i])
      );
      
      if (interaction) {
        interactions.push(interaction);
      }
    }
  }
  
  return interactions;
};

export const getInteractionsBySeverity = (interactions: DrugInteraction[]) => {
  return {
    contraindicated: interactions.filter(i => i.severity === SeverityLevel.CONTRAINDICATED),
    high: interactions.filter(i => i.severity === SeverityLevel.HIGH),
    moderate: interactions.filter(i => i.severity === SeverityLevel.MODERATE),
    low: interactions.filter(i => i.severity === SeverityLevel.LOW)
  };
};