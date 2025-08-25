"use client";

import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogTrigger,
} from "@/components/ui/alert-dialog";
import { Button } from "@/components/ui/button";
import { useToast } from "@/hooks/use-toast";
import { AnalysisResult, Report } from "@/lib/types";
import { Loader2, Send } from "lucide-react";
import { useState } from "react";
import { v4 as uuidv4 } from 'uuid';


interface ReportDialogProps {
  analysisResult: AnalysisResult;
  imageUrl: string | null;
}

export function ReportDialog({ analysisResult, imageUrl }: ReportDialogProps) {
  const { toast } = useToast();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const hasViolations = analysisResult.violations && analysisResult.violations.length > 0;

  const handleReport = async () => {
    if (!imageUrl) {
        toast({
            variant: "destructive",
            title: "Submission Failed",
            description: "No image found to submit.",
        });
        return;
    }
    
    setIsSubmitting(true);

    try {
      // Simulate submission delay
      await new Promise(resolve => setTimeout(resolve, 1000));

      const newReport: Report = {
        id: uuidv4(),
        imageUrl,
        timestamp: new Date().toISOString(),
        status: 'new',
        ...analysisResult,
      };

      const storedReports = localStorage.getItem("reports");
      const reports = storedReports ? JSON.parse(storedReports) : [];
      reports.push(newReport);
      localStorage.setItem("reports", JSON.stringify(reports));

      // Dispatch a custom event to notify other components (like the admin page)
      window.dispatchEvent(new Event('reportsUpdated'));
      
      toast({
        title: "✅ Report Submitted",
        description: "Thank you for your contribution to urban safety and compliance.",
      });

    } catch (error) {
       toast({
            variant: "destructive",
            title: "Submission Failed",
            description: "Could not save the report to local storage.",
        });
    } finally {
        setIsSubmitting(false);
    }
  };

  return (
    <AlertDialog>
      <AlertDialogTrigger asChild>
        <Button size="lg" className="w-full" variant={hasViolations ? "destructive" : "default"}>
          <Send className="mr-2 h-4 w-4" />
          Submit Anonymous Report
        </Button>
      </AlertDialogTrigger>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Confirm Report Submission</AlertDialogTitle>
          <AlertDialogDescription>
            You are about to submit a report for this billboard. This action will include the captured image, geotagged location, a timestamp, and the analysis data.
            <br/><br/>
            <span className="font-semibold text-foreground">Data Privacy Notice:</span> Your report is submitted anonymously. We do not collect or store any personal information associated with your device or identity.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <AlertDialogFooter>
          <AlertDialogCancel disabled={isSubmitting}>Cancel</AlertDialogCancel>
          <AlertDialogAction onClick={handleReport} disabled={isSubmitting}>
            {isSubmitting && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
            {isSubmitting ? "Submitting..." : "Confirm & Submit"}
          </AlertDialogAction>
        </AlertDialogFooter>
      </AlertDialogContent>
    </AlertDialog>
  );
}
