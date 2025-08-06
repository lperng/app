import { NextRequest, NextResponse } from 'next/server';
import { sampleDrugs } from '@/data/drugs';
import { ApiResponse } from '@/types';

export async function GET(
  request: NextRequest,
  { params }: { params: { id: string } }
) {
  try {
    const { id } = params;
    const drug = sampleDrugs.find(d => d.id === id);

    if (!drug) {
      const response: ApiResponse<null> = {
        success: false,
        error: 'Drug not found'
      };
      return NextResponse.json(response, { status: 404 });
    }

    const response: ApiResponse<typeof drug> = {
      success: true,
      data: drug
    };

    return NextResponse.json(response);
  } catch (error) {
    console.error('Error fetching drug:', error);
    const response: ApiResponse<null> = {
      success: false,
      error: 'Internal server error'
    };
    return NextResponse.json(response, { status: 500 });
  }
}