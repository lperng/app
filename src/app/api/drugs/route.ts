import { NextRequest, NextResponse } from 'next/server';
import { sampleDrugs, specialtyDrugs } from '@/data/drugs';
import { ApiResponse, DrugSearchResult, MedicalSpecialty } from '@/types';

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const query = searchParams.get('q');
    const specialty = searchParams.get('specialty') as MedicalSpecialty;
    const page = parseInt(searchParams.get('page') || '1');
    const limit = parseInt(searchParams.get('limit') || '10');

    let filteredDrugs = sampleDrugs;

    // Filter by specialty if provided
    if (specialty && Object.values(MedicalSpecialty).includes(specialty)) {
      const specialtyFilter = specialty as keyof typeof specialtyDrugs;
      if (specialtyFilter in specialtyDrugs) {
        filteredDrugs = specialtyDrugs[specialtyFilter];
      }
    }

    // Search by query if provided
    if (query) {
      const searchTerm = query.toLowerCase();
      filteredDrugs = filteredDrugs.filter(drug =>
        drug.name.toLowerCase().includes(searchTerm) ||
        drug.nameEn.toLowerCase().includes(searchTerm) ||
        drug.nameCh.includes(searchTerm) ||
        drug.activeIngredient.toLowerCase().includes(searchTerm) ||
        drug.category.toLowerCase().includes(searchTerm)
      );
    }

    // Pagination
    const startIndex = (page - 1) * limit;
    const endIndex = startIndex + limit;
    const paginatedDrugs = filteredDrugs.slice(startIndex, endIndex);

    const result: DrugSearchResult = {
      drugs: paginatedDrugs,
      total: filteredDrugs.length,
      page,
      limit
    };

    const response: ApiResponse<DrugSearchResult> = {
      success: true,
      data: result
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error('Error searching drugs:', error);
    const response: ApiResponse<null> = {
      success: false,
      error: 'Internal server error'
    };
    return NextResponse.json(response, { status: 500 });
  }
}

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();
    const { drugIds } = body;

    if (!drugIds || !Array.isArray(drugIds)) {
      const response: ApiResponse<null> = {
        success: false,
        error: 'Invalid drug IDs provided'
      };
      return NextResponse.json(response, { status: 400 });
    }

    const drugs = sampleDrugs.filter(drug => drugIds.includes(drug.id));

    const response: ApiResponse<typeof drugs> = {
      success: true,
      data: drugs
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error('Error fetching drugs:', error);
    const response: ApiResponse<null> = {
      success: false,
      error: 'Internal server error'
    };
    return NextResponse.json(response, { status: 500 });
  }
}