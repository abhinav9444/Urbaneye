import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";
import type { AnalysisResult } from "@/lib/types";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import { AlertTriangle, MapPin, Ruler, ScanText, FileText, Tag, CheckCircle2 } from "lucide-react";
import { Separator } from "@/components/ui/separator";
import { ReportDialog } from "./report-dialog";
import { Badge } from "@/components/ui/badge";

interface AnalysisPanelProps {
  analysis: AnalysisResult | null;
  imageUrl: string | null;
  isLoading: boolean;
  error: string | null;
}

export function AnalysisPanel({ analysis, imageUrl, isLoading, error }: AnalysisPanelProps) {
  if (isLoading) {
    return <AnalysisSkeleton />;
  }

  if (error) {
    return (
      <Card className="border-destructive/50">
        <CardHeader>
            <CardTitle className="flex items-center gap-2 text-destructive"><AlertTriangle /> Analysis Error</CardTitle>
        </CardHeader>
        <CardContent>
            <Alert variant="destructive">
                <AlertDescription>{error}</AlertDescription>
            </Alert>
        </CardContent>
      </Card>
    );
  }

  if (!analysis) {
    return (
      <Card className="flex items-center justify-center h-full min-h-[300px] lg:min-h-full border-dashed shadow-none">
        <div className="text-center text-muted-foreground p-8">
          <FileText className="mx-auto h-12 w-12 mb-4" />
          <h3 className="mt-4 text-lg font-medium flex items-center justify-center gap-2"><span className="bg-primary text-primary-foreground rounded-full h-8 w-8 flex items-center justify-center font-bold text-sm">2</span> View Analysis</h3>
          <p className="mt-2 text-sm max-w-xs mx-auto">Upload a billboard image to see detailed analysis including dimensions, content, and potential regulatory issues.</p>
        </div>
      </Card>
    );
  }

  const hasViolations = analysis.violations && analysis.violations.length > 0;

  return (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-3">
            <Ruler className="text-primary"/>
            Billboard Details
          </CardTitle>
          <CardDescription>Physical characteristics of the billboard.</CardDescription>
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="flex flex-col space-y-1.5 p-4 bg-muted/50 rounded-lg">
            <span className="font-medium text-muted-foreground">Dimensions</span>
            <span className="font-mono text-foreground text-base">{analysis.dimensions.width.toFixed(2)}m x {analysis.dimensions.height.toFixed(2)}m</span>
          </div>
          <div className="flex flex-col space-y-1.5 p-4 bg-muted/50 rounded-lg">
            <span className="font-medium text-muted-foreground flex items-center gap-2"><MapPin className="h-4 w-4"/> Geolocation</span>
            <span className="font-mono text-foreground text-base">{analysis.geolocation.latitude.toFixed(4)}, {analysis.geolocation.longitude.toFixed(4)}</span>
          </div>
        </CardContent>
      </Card>

      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-3">
            <ScanText className="text-primary"/>
            Content Analysis
          </CardTitle>
          <CardDescription>AI-powered breakdown of the ad content.</CardDescription>
        </CardHeader>
        <CardContent className="space-y-4">
          <div className="space-y-2">
            <h4 className="font-medium text-muted-foreground flex items-center gap-2 text-sm"><Tag className="h-4 w-4"/> Ad Category</h4>
            <Badge variant="secondary" className="text-base py-1 px-3">{analysis.category}</Badge>
          </div>
          <Separator/>
          <div className="space-y-2">
            <h4 className="font-medium text-muted-foreground text-sm">Detected Text (OCR)</h4>
            <p className="text-sm text-foreground p-4 bg-muted/50 rounded-md whitespace-pre-wrap font-mono h-48 overflow-auto">{analysis.ocrText || "No text detected."}</p>
          </div>
        </CardContent>
      </Card>

      <Card className="bg-gradient-to-br from-card to-muted/30">
        <CardHeader>
          <CardTitle className="flex items-center gap-2">
           <span className="bg-primary text-primary-foreground rounded-full h-8 w-8 flex items-center justify-center font-bold text-sm">3</span>
            Check Violations & Report
          </CardTitle>
          <CardDescription>Review for compliance and submit your report.</CardDescription>
        </CardHeader>
        <CardContent>
          {hasViolations ? (
             <Alert variant="destructive" className="space-y-3 shadow-inner bg-destructive/10">
              <AlertTitle className="font-bold flex items-center gap-2"><AlertTriangle/> Potential Violations Detected!</AlertTitle>
              <AlertDescription>
                <ul className="list-disc list-inside space-y-1 pl-2">
                  {analysis.violations.map((violation, index) => (
                    <li key={index}>{violation}</li>
                  ))}
                </ul>
              </AlertDescription>
            </Alert>
          ) : (
            <Alert className="bg-green-500/10 border-green-500/30 text-green-700">
               <CheckCircle2 className="h-4 w-4 text-green-600" />
               <AlertTitle className="font-bold text-green-800">No Violations Found</AlertTitle>
               <AlertDescription className="text-green-700">
                The ad content appears to comply with regulations. You can still submit a report if you believe there is an issue.
               </AlertDescription>
            </Alert>
          )}
        </CardContent>
        <CardFooter>
          <ReportDialog analysisResult={analysis} imageUrl={imageUrl} />
        </CardFooter>
      </Card>
    </div>
  );
}

const AnalysisSkeleton = () => (
    <div className="space-y-6">
      <Card>
        <CardHeader>
          <Skeleton className="h-6 w-1/2" />
           <Skeleton className="h-4 w-3/4" />
        </CardHeader>
        <CardContent className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <Skeleton className="h-16 w-full" />
          <Skeleton className="h-16 w-full" />
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <Skeleton className="h-6 w-1/2" />
          <Skeleton className="h-4 w-3/4" />
        </CardHeader>
        <CardContent className="space-y-4">
          <Skeleton className="h-8 w-1/3" />
          <Separator />
          <Skeleton className="h-32 w-full" />
        </CardContent>
      </Card>
      <Card>
        <CardHeader>
          <Skeleton className="h-6 w-1/2" />
          <Skeleton className="h-4 w-3/4" />
        </CardHeader>
        <CardContent>
          <Skeleton className="h-24 w-full" />
        </CardContent>
      </Card>
    </div>
);
