'use client';

import { useState } from 'react';
import { Plus, X, Search } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { Badge } from '@/components/ui/badge';
import { 
  PrescriptionFormData, 
  MedicationFormData, 
  MedicalSpecialty,
  Drug 
} from '@/types';
import { MEDICAL_SPECIALTIES, COMMON_FREQUENCIES, COMMON_ROUTES } from '@/lib/constants';

interface PrescriptionFormProps {
  onSubmit: (data: PrescriptionFormData) => void;
  isLoading?: boolean;
}

export function PrescriptionForm({ onSubmit, isLoading = false }: PrescriptionFormProps) {
  const [specialty, setSpecialty] = useState<MedicalSpecialty | ''>('');
  const [medications, setMedications] = useState<MedicationFormData[]>([
    {
      drugId: '',
      drugName: '',
      dosage: '',
      frequency: '',
      route: '口服',
      duration: 7,
      instructions: ''
    }
  ]);
  const [notes, setNotes] = useState('');
  const [drugSearchResults, setDrugSearchResults] = useState<Drug[]>([]);
  const [searchingDrugIndex, setSearchingDrugIndex] = useState<number | null>(null);
  const [searchQuery, setSearchQuery] = useState('');

  const addMedication = () => {
    setMedications([
      ...medications,
      {
        drugId: '',
        drugName: '',
        dosage: '',
        frequency: '',
        route: '口服',
        duration: 7,
        instructions: ''
      }
    ]);
  };

  const removeMedication = (index: number) => {
    if (medications.length > 1) {
      setMedications(medications.filter((_, i) => i !== index));
    }
  };

  const updateMedication = (index: number, field: keyof MedicationFormData, value: string | number) => {
    const updated = medications.map((med, i) => 
      i === index ? { ...med, [field]: value } : med
    );
    setMedications(updated);
  };

  const searchDrugs = async (query: string, index: number) => {
    if (!query.trim()) {
      setDrugSearchResults([]);
      setSearchingDrugIndex(null);
      return;
    }

    setSearchingDrugIndex(index);
    setSearchQuery(query);

    try {
      const params = new URLSearchParams({
        q: query,
        ...(specialty && { specialty })
      });
      
      const response = await fetch(`/api/drugs?${params}`);
      const data = await response.json();
      
      if (data.success) {
        setDrugSearchResults(data.data.drugs);
      }
    } catch (error) {
      console.error('Error searching drugs:', error);
      setDrugSearchResults([]);
    }
  };

  const selectDrug = (drug: Drug, index: number) => {
    updateMedication(index, 'drugId', drug.id);
    updateMedication(index, 'drugName', drug.nameCh);
    setDrugSearchResults([]);
    setSearchingDrugIndex(null);
    setSearchQuery('');
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!specialty) {
      alert('請選擇科別');
      return;
    }

    const validMedications = medications.filter(med => med.drugId && med.drugName);
    if (validMedications.length === 0) {
      alert('請至少添加一個藥物');
      return;
    }

    const formData: PrescriptionFormData = {
      specialty: specialty as MedicalSpecialty,
      medications: validMedications,
      notes: notes.trim() || undefined
    };

    onSubmit(formData);
  };

  return (
    <Card className="w-full max-w-4xl mx-auto">
      <CardHeader>
        <CardTitle className="flex items-center gap-2">
          <span>🏥</span>
          處方箋輸入
        </CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Specialty Selection */}
          <div className="space-y-2">
            <Label htmlFor="specialty">科別 *</Label>
            <Select value={specialty} onValueChange={setSpecialty}>
              <SelectTrigger>
                <SelectValue placeholder="請選擇科別" />
              </SelectTrigger>
              <SelectContent>
                {MEDICAL_SPECIALTIES.map((spec) => (
                  <SelectItem key={spec.value} value={spec.value}>
                    <div className="flex items-center gap-2">
                      <span>{spec.icon}</span>
                      <span>{spec.label}</span>
                    </div>
                  </SelectItem>
                ))}
              </SelectContent>
            </Select>
          </div>

          {/* Medications */}
          <div className="space-y-4">
            <div className="flex items-center justify-between">
              <Label>藥物清單 *</Label>
              <Button
                type="button"
                variant="outline"
                size="sm"
                onClick={addMedication}
                className="flex items-center gap-1"
              >
                <Plus className="w-4 h-4" />
                添加藥物
              </Button>
            </div>

            {medications.map((medication, index) => (
              <Card key={index} className="p-4 relative">
                {medications.length > 1 && (
                  <Button
                    type="button"
                    variant="ghost"
                    size="sm"
                    className="absolute top-2 right-2 text-red-500 hover:text-red-700"
                    onClick={() => removeMedication(index)}
                  >
                    <X className="w-4 h-4" />
                  </Button>
                )}
                
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                  {/* Drug Name with Search */}
                  <div className="space-y-2 relative">
                    <Label>藥品名稱 *</Label>
                    <div className="relative">
                      <Input
                        value={medication.drugName}
                        onChange={(e) => {
                          updateMedication(index, 'drugName', e.target.value);
                          searchDrugs(e.target.value, index);
                        }}
                        placeholder="搜尋藥品名稱"
                        className="pr-8"
                      />
                      <Search className="absolute right-2 top-1/2 transform -translate-y-1/2 w-4 h-4 text-gray-400" />
                    </div>
                    
                    {/* Search Results */}
                    {searchingDrugIndex === index && drugSearchResults.length > 0 && (
                      <Card className="absolute top-full left-0 right-0 z-10 max-h-60 overflow-y-auto">
                        <CardContent className="p-2">
                          {drugSearchResults.map((drug) => (
                            <div
                              key={drug.id}
                              className="p-2 hover:bg-gray-50 cursor-pointer rounded border-b last:border-b-0"
                              onClick={() => selectDrug(drug, index)}
                            >
                              <div className="font-medium">{drug.nameCh}</div>
                              <div className="text-sm text-gray-500">{drug.nameEn}</div>
                              <div className="text-xs text-gray-400">
                                {drug.activeIngredient} • {drug.category}
                              </div>
                            </div>
                          ))}
                        </CardContent>
                      </Card>
                    )}
                  </div>

                  <div className="space-y-2">
                    <Label>劑量 *</Label>
                    <Input
                      value={medication.dosage}
                      onChange={(e) => updateMedication(index, 'dosage', e.target.value)}
                      placeholder="例：10mg, 1顆"
                    />
                  </div>

                  <div className="space-y-2">
                    <Label>頻率 *</Label>
                    <Select
                      value={medication.frequency}
                      onValueChange={(value) => updateMedication(index, 'frequency', value)}
                    >
                      <SelectTrigger>
                        <SelectValue placeholder="選擇用藥頻率" />
                      </SelectTrigger>
                      <SelectContent>
                        {COMMON_FREQUENCIES.map((freq) => (
                          <SelectItem key={freq} value={freq}>
                            {freq}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>給藥途徑</Label>
                    <Select
                      value={medication.route}
                      onValueChange={(value) => updateMedication(index, 'route', value)}
                    >
                      <SelectTrigger>
                        <SelectValue />
                      </SelectTrigger>
                      <SelectContent>
                        {COMMON_ROUTES.map((route) => (
                          <SelectItem key={route} value={route}>
                            {route}
                          </SelectItem>
                        ))}
                      </SelectContent>
                    </Select>
                  </div>

                  <div className="space-y-2">
                    <Label>天數</Label>
                    <Input
                      type="number"
                      min="1"
                      max="365"
                      value={medication.duration}
                      onChange={(e) => updateMedication(index, 'duration', parseInt(e.target.value) || 7)}
                    />
                  </div>

                  <div className="space-y-2 md:col-span-2">
                    <Label>用法說明</Label>
                    <Input
                      value={medication.instructions}
                      onChange={(e) => updateMedication(index, 'instructions', e.target.value)}
                      placeholder="特殊用法說明（選填）"
                    />
                  </div>
                </div>
              </Card>
            ))}
          </div>

          {/* Notes */}
          <div className="space-y-2">
            <Label htmlFor="notes">備註</Label>
            <Textarea
              id="notes"
              value={notes}
              onChange={(e) => setNotes(e.target.value)}
              placeholder="處方備註或特殊注意事項（選填）"
              rows={3}
            />
          </div>

          {/* Submit Button */}
          <div className="flex justify-end gap-2">
            <Button
              type="submit"
              disabled={isLoading}
              className="min-w-32"
            >
              {isLoading ? '檢查中...' : '檢查藥物交互作用'}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}