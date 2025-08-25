import type { DetectBillboardDimensionsOutput } from "@/ai/flows/detect-billboard-dimensions";
import type { AnalyzeBillboardContentOutput } from "@/ai/flows/analyze-billboard-content";

export type AnalysisResult = DetectBillboardDimensionsOutput & AnalyzeBillboardContentOutput;

export type ReportStatus = 'new' | 'verified' | 'action_taken';

export type Report = {
    id: string;
    imageUrl: string;
    timestamp: string; // Storing as ISO string in localStorage
    status: ReportStatus;
} & AnalysisResult;
