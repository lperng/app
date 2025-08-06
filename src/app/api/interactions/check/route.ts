import { NextRequest, NextResponse } from 'next/server';
import { sampleDrugs } from '@/data/drugs';
import { findInteractions, getInteractionsBySeverity } from '@/data/interactions';
import { 
  ApiResponse, 
  InteractionCheckResult, 
  InteractionAnalysis, 
  DetectedInteraction,
  Recommendation,
  SeverityLevel,
  RecommendationType,
  Priority,
  PrescriptionMedication
} from '@/types';

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { drugIds, prescriptionId } = body;

    if (!drugIds || !Array.isArray(drugIds) || drugIds.length < 2) {
      const response: ApiResponse<null> = {
        success: false,
        error: 'At least two drug IDs are required for interaction checking'
      };
      return NextResponse.json(response, { status: 400 });
    }

    // Find all interactions between the provided drugs
    const interactions = findInteractions(drugIds);
    const drugs = sampleDrugs.filter(drug => drugIds.includes(drug.id));
    
    // Create detected interactions with full drug information
    const detectedInteractions: DetectedInteraction[] = interactions.map(interaction => {
      const drug1 = drugs.find(d => d.id === interaction.drug1Id)!;
      const drug2 = drugs.find(d => d.id === interaction.drug2Id)!;
      
      return {
        interaction,
        drug1,
        drug2,
        medication1: {} as PrescriptionMedication, // Would be filled with actual prescription data
        medication2: {} as PrescriptionMedication, // Would be filled with actual prescription data
        severity: interaction.severity,
        description: interaction.description,
        recommendation: interaction.recommendation
      };
    });

    // Generate recommendations based on interactions
    const recommendations: Recommendation[] = [];
    let recommendationId = 1;

    // Group interactions by severity for better recommendations
    const interactionsBySeverity = getInteractionsBySeverity(interactions);

    // High severity and contraindicated interactions
    [...interactionsBySeverity.contraindicated, ...interactionsBySeverity.high].forEach(interaction => {
      const drug1 = drugs.find(d => d.id === interaction.drug1Id)!;
      const drug2 = drugs.find(d => d.id === interaction.drug2Id)!;
      
      recommendations.push({
        id: `rec-${recommendationId++}`,
        type: RecommendationType.CONTRAINDICATION_WARNING,
        priority: interaction.severity === SeverityLevel.CONTRAINDICATED ? Priority.CRITICAL : Priority.HIGH,
        title: `嚴重藥物交互作用警告`,
        description: `${drug1.nameCh} 與 ${drug2.nameCh} 併用具有${interaction.severity === SeverityLevel.CONTRAINDICATED ? '禁忌' : '高風險'}`,
        action: interaction.recommendation,
        drugIds: [interaction.drug1Id, interaction.drug2Id]
      });
    });

    // Moderate severity interactions
    interactionsBySeverity.moderate.forEach(interaction => {
      const drug1 = drugs.find(d => d.id === interaction.drug1Id)!;
      const drug2 = drugs.find(d => d.id === interaction.drug2Id)!;
      
      recommendations.push({
        id: `rec-${recommendationId++}`,
        type: RecommendationType.MONITORING_REQUIRED,
        priority: Priority.MEDIUM,
        title: `需要監測的藥物交互作用`,
        description: `${drug1.nameCh} 與 ${drug2.nameCh} 併用需要密切監測`,
        action: interaction.recommendation,
        drugIds: [interaction.drug1Id, interaction.drug2Id]
      });
    });

    // Low severity interactions
    interactionsBySeverity.low.forEach(interaction => {
      const drug1 = drugs.find(d => d.id === interaction.drug1Id)!;
      const drug2 = drugs.find(d => d.id === interaction.drug2Id)!;
      
      recommendations.push({
        id: `rec-${recommendationId++}`,
        type: RecommendationType.DOSE_ADJUSTMENT,
        priority: Priority.LOW,
        title: `輕微藥物交互作用`,
        description: `${drug1.nameCh} 與 ${drug2.nameCh} 併用可能需要劑量調整`,
        action: interaction.recommendation,
        drugIds: [interaction.drug1Id, interaction.drug2Id]
      });
    });

    // Determine overall risk level
    let overallRiskLevel = SeverityLevel.LOW;
    if (interactionsBySeverity.contraindicated.length > 0) {
      overallRiskLevel = SeverityLevel.CONTRAINDICATED;
    } else if (interactionsBySeverity.high.length > 0) {
      overallRiskLevel = SeverityLevel.HIGH;
    } else if (interactionsBySeverity.moderate.length > 0) {
      overallRiskLevel = SeverityLevel.MODERATE;
    }

    const analysis: InteractionAnalysis = {
      prescriptionId: prescriptionId || `temp-${Date.now()}`,
      interactions: detectedInteractions,
      recommendations,
      overallRiskLevel,
      analysisDate: new Date()
    };

    const result: InteractionCheckResult = {
      analysis,
      hasInteractions: interactions.length > 0,
      highRiskInteractions: interactionsBySeverity.contraindicated.length + interactionsBySeverity.high.length,
      moderateRiskInteractions: interactionsBySeverity.moderate.length,
      lowRiskInteractions: interactionsBySeverity.low.length
    };

    const response: ApiResponse<InteractionCheckResult> = {
      success: true,
      data: result,
      message: interactions.length > 0 
        ? `發現 ${interactions.length} 個藥物交互作用` 
        : '未發現藥物交互作用'
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error('Error checking drug interactions:', error);
    const response: ApiResponse<null> = {
      success: false,
      error: 'Internal server error'
    };
    return NextResponse.json(response, { status: 500 });
  }
}