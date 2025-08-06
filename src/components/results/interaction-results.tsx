'use client';

import { AlertTriangle, CheckCircle, Info, XCircle } from 'lucide-react';
import { Alert, AlertDescription, AlertTitle } from '@/components/ui/alert';
import { Badge } from '@/components/ui/badge';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { 
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from '@/components/ui/table';
import { InteractionCheckResult, SeverityLevel } from '@/types';
import { SEVERITY_COLORS, SEVERITY_LABELS } from '@/lib/constants';

interface InteractionResultsProps {
  results: InteractionCheckResult;
}

export function InteractionResults({ results }: InteractionResultsProps) {
  const { analysis, hasInteractions, highRiskInteractions, moderateRiskInteractions, lowRiskInteractions } = results;
  const { interactions, recommendations, overallRiskLevel } = analysis;

  const getSeverityIcon = (severity: SeverityLevel) => {
    switch (severity) {
      case SeverityLevel.CONTRAINDICATED:
        return <XCircle className="w-5 h-5" />;
      case SeverityLevel.HIGH:
        return <AlertTriangle className="w-5 h-5" />;
      case SeverityLevel.MODERATE:
        return <Info className="w-5 h-5" />;
      case SeverityLevel.LOW:
        return <CheckCircle className="w-5 h-5" />;
      default:
        return <Info className="w-5 h-5" />;
    }
  };

  const getOverallRiskAlert = () => {
    if (!hasInteractions) {
      return (
        <Alert className="border-green-200 bg-green-50">
          <CheckCircle className="h-4 w-4 text-green-600" />
          <AlertTitle className="text-green-800">未發現藥物交互作用</AlertTitle>
          <AlertDescription className="text-green-700">
            所選藥物之間未發現已知的藥物交互作用，但仍建議定期監測患者狀況。
          </AlertDescription>
        </Alert>
      );
    }

    const alertClass = SEVERITY_COLORS[overallRiskLevel];
    const icon = getSeverityIcon(overallRiskLevel);
    
    return (
      <Alert className={`border ${alertClass}`}>
        {icon}
        <AlertTitle>
          發現 {SEVERITY_LABELS[overallRiskLevel]} 風險的藥物交互作用
        </AlertTitle>
        <AlertDescription>
          共發現 {interactions.length} 個藥物交互作用
          {highRiskInteractions > 0 && ` (${highRiskInteractions} 個高風險)`}
          {moderateRiskInteractions > 0 && ` (${moderateRiskInteractions} 個中等風險)`}
          {lowRiskInteractions > 0 && ` (${lowRiskInteractions} 個輕微風險)`}
        </AlertDescription>
      </Alert>
    );
  };

  return (
    <div className="space-y-6">
      {/* Overall Risk Assessment */}
      {getOverallRiskAlert()}

      {/* Interaction Details */}
      {hasInteractions && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <AlertTriangle className="w-5 h-5" />
              藥物交互作用詳情
            </CardTitle>
          </CardHeader>
          <CardContent>
            <Table>
              <TableHeader>
                <TableRow>
                  <TableHead>藥物組合</TableHead>
                  <TableHead>風險等級</TableHead>
                  <TableHead>交互作用類型</TableHead>
                  <TableHead>描述</TableHead>
                </TableRow>
              </TableHeader>
              <TableBody>
                {interactions.map((interaction, index) => (
                  <TableRow key={index}>
                    <TableCell>
                      <div className="space-y-1">
                        <div className="font-medium">
                          {interaction.drug1.nameCh} + {interaction.drug2.nameCh}
                        </div>
                        <div className="text-sm text-gray-500">
                          {interaction.drug1.nameEn} + {interaction.drug2.nameEn}
                        </div>
                      </div>
                    </TableCell>
                    <TableCell>
                      <Badge 
                        variant="outline" 
                        className={SEVERITY_COLORS[interaction.severity]}
                      >
                        <div className="flex items-center gap-1">
                          {getSeverityIcon(interaction.severity)}
                          <span className="text-xs">
                            {SEVERITY_LABELS[interaction.severity]}
                          </span>
                        </div>
                      </Badge>
                    </TableCell>
                    <TableCell>
                      <span className="text-sm">
                        {interaction.interaction.interactionType === 'pharmacokinetic' && '藥物動力學'}
                        {interaction.interaction.interactionType === 'pharmacodynamic' && '藥物效力學'}
                        {interaction.interaction.interactionType === 'synergistic' && '協同作用'}
                        {interaction.interaction.interactionType === 'antagonistic' && '拮抗作用'}
                        {interaction.interaction.interactionType === 'duplicate_therapy' && '重複療法'}
                      </span>
                    </TableCell>
                    <TableCell>
                      <div className="max-w-md">
                        <p className="text-sm">{interaction.description}</p>
                        {interaction.interaction.mechanism && (
                          <p className="text-xs text-gray-500 mt-1">
                            機制：{interaction.interaction.mechanism}
                          </p>
                        )}
                      </div>
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </CardContent>
        </Card>
      )}

      {/* Recommendations */}
      {recommendations.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle className="flex items-center gap-2">
              <Info className="w-5 h-5" />
              用藥建議
            </CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-4">
              {recommendations.map((recommendation) => {
                const priorityColors = {
                  critical: 'border-red-500 bg-red-50',
                  high: 'border-orange-500 bg-orange-50',
                  medium: 'border-yellow-500 bg-yellow-50',
                  low: 'border-blue-500 bg-blue-50'
                };

                const priorityLabels = {
                  critical: '緊急',
                  high: '高度重要',
                  medium: '中度重要',
                  low: '一般注意'
                };

                return (
                  <Alert key={recommendation.id} className={priorityColors[recommendation.priority]}>
                    <div className="flex items-start gap-3">
                      <div className="flex-shrink-0 mt-0.5">
                        {recommendation.priority === 'critical' && <XCircle className="w-5 h-5 text-red-600" />}
                        {recommendation.priority === 'high' && <AlertTriangle className="w-5 h-5 text-orange-600" />}
                        {recommendation.priority === 'medium' && <Info className="w-5 h-5 text-yellow-600" />}
                        {recommendation.priority === 'low' && <CheckCircle className="w-5 h-5 text-blue-600" />}
                      </div>
                      <div className="flex-1 space-y-2">
                        <div className="flex items-center gap-2">
                          <AlertTitle className="text-sm font-semibold">
                            {recommendation.title}
                          </AlertTitle>
                          <Badge variant="outline" className="text-xs">
                            {priorityLabels[recommendation.priority]}
                          </Badge>
                        </div>
                        <AlertDescription className="text-sm">
                          <p className="mb-2">{recommendation.description}</p>
                          <p className="font-medium">建議處置：{recommendation.action}</p>
                        </AlertDescription>
                      </div>
                    </div>
                  </Alert>
                );
              })}
            </div>
          </CardContent>
        </Card>
      )}

      {/* Analysis Summary */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
            <Info className="w-5 h-5" />
            分析摘要
          </CardTitle>
        </CardHeader>
        <CardContent>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="text-center">
              <div className="text-2xl font-bold text-red-600">{highRiskInteractions}</div>
              <div className="text-sm text-gray-600">高風險交互作用</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-yellow-600">{moderateRiskInteractions}</div>
              <div className="text-sm text-gray-600">中等風險交互作用</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-green-600">{lowRiskInteractions}</div>
              <div className="text-sm text-gray-600">輕微風險交互作用</div>
            </div>
            <div className="text-center">
              <div className="text-2xl font-bold text-blue-600">{recommendations.length}</div>
              <div className="text-sm text-gray-600">建議事項</div>
            </div>
          </div>
          
          <div className="mt-4 pt-4 border-t text-xs text-gray-500">
            <p>分析時間：{new Date(analysis.analysisDate).toLocaleString('zh-TW')}</p>
            <p className="mt-1">
              ⚠️ 此分析結果僅供參考，實際用藥決策請諮詢專業醫療人員
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}