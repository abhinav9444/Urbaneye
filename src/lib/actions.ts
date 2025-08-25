'use server';

import { analyzeBillboardContent } from '@/ai/flows/analyze-billboard-content';
import { detectBillboardDimensions } from '@/ai/flows/detect-billboard-dimensions';
import type { AnalysisResult } from './types';

export async function analyzeBillboard(photoDataUri: string): Promise<{ data: AnalysisResult | null; error: string | null; }> {
  try {
    const [dimensionsResult, contentResult] = await Promise.all([
      detectBillboardDimensions({ photoDataUri }),
      analyzeBillboardContent({ photoDataUri }),
    ]);

    if (!dimensionsResult || !contentResult) {
      throw new Error("AI analysis returned incomplete data.");
    }
    
    const combinedResult: AnalysisResult = {
      ...dimensionsResult,
      ...contentResult,
    };

    return { data: combinedResult, error: null };
  } catch (error) {
    console.error("Error in analyzeBillboard:", error);
    const errorMessage = error instanceof Error ? error.message : "An unknown error occurred during AI analysis.";
    return { data: null, error: errorMessage };
  }
}
