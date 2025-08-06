'use client';

import { useState } from 'react';
import { PrescriptionForm } from '@/components/forms/prescription-form';
import { InteractionResults } from '@/components/results/interaction-results';
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from '@/components/ui/card';
import { Separator } from '@/components/ui/separator';
import { PrescriptionFormData, InteractionCheckResult } from '@/types';

export default function HomePage() {
  const [isLoading, setIsLoading] = useState(false);
  const [results, setResults] = useState<InteractionCheckResult | null>(null);
  const [error, setError] = useState<string | null>(null);

  const handlePrescriptionSubmit = async (data: PrescriptionFormData) => {
    setIsLoading(true);
    setError(null);
    setResults(null);

    try {
      // Extract drug IDs from the form data
      const drugIds = data.medications.map(med => med.drugId);

      const response = await fetch('/api/interactions/check', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          drugIds,
          prescriptionId: `temp-${Date.now()}`
        }),
      });

      const result = await response.json();

      if (result.success) {
        setResults(result.data);
      } else {
        setError(result.error || '檢查藥物交互作用時發生錯誤');
      }
    } catch (err) {
      console.error('Error checking interactions:', err);
      setError('網路連接錯誤，請稍後重試');
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Header */}
      <header className="bg-white border-b">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-6">
          <div className="text-center">
            <h1 className="text-3xl font-bold text-gray-900">
              藥物交互作用檢查系統
            </h1>
            <p className="mt-2 text-lg text-gray-600">
              智能藥物安全分析，降低用藥風險
            </p>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="space-y-8">
          {/* Introduction Card */}
          <Card>
            <CardHeader>
              <CardTitle className="flex items-center gap-2">
                <span>ℹ️</span>
                系統介紹
              </CardTitle>
              <CardDescription>
                本系統提供專業的藥物交互作用分析，幫助醫療人員識別潛在的用藥風險
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                <div className="text-center">
                  <div className="text-2xl mb-2">🏥</div>
                  <h3 className="font-semibold text-gray-900">多科別支援</h3>
                  <p className="text-sm text-gray-600 mt-1">
                    支援心臟科、神經科、精神科等14個專科的常用藥物
                  </p>
                </div>
                <div className="text-center">
                  <div className="text-2xl mb-2">⚠️</div>
                  <h3 className="font-semibold text-gray-900">風險分級</h3>
                  <p className="text-sm text-gray-600 mt-1">
                    提供輕微、中等、嚴重、禁忌四級風險評估
                  </p>
                </div>
                <div className="text-center">
                  <div className="text-2xl mb-2">💡</div>
                  <h3 className="font-semibold text-gray-900">智能建議</h3>
                  <p className="text-sm text-gray-600 mt-1">
                    基於臨床證據提供個人化用藥建議
                  </p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Separator />

          {/* Prescription Form */}
          <PrescriptionForm 
            onSubmit={handlePrescriptionSubmit} 
            isLoading={isLoading}
          />

          {/* Error Display */}
          {error && (
            <Card className="border-red-200 bg-red-50">
              <CardContent className="pt-6">
                <div className="flex items-center gap-2 text-red-800">
                  <span>❌</span>
                  <span className="font-semibold">錯誤</span>
                </div>
                <p className="text-red-700 mt-2">{error}</p>
              </CardContent>
            </Card>
          )}

          {/* Results Display */}
          {results && (
            <div className="space-y-4">
              <Separator />
              <div>
                <h2 className="text-2xl font-bold text-gray-900 mb-4">
                  分析結果
                </h2>
                <InteractionResults results={results} />
              </div>
            </div>
          )}
        </div>
      </main>

      {/* Footer */}
      <footer className="bg-white border-t mt-16">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="text-center text-gray-600">
            <p className="text-sm">
              ⚠️ 本系統僅供醫療專業人員參考使用，不可替代專業醫療判斷
            </p>
            <p className="text-xs mt-2">
              Drug Interaction Checker System © 2024
            </p>
          </div>
        </div>
      </footer>
    </div>
  );
}