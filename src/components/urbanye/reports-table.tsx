
"use client";

import { useState, useEffect } from "react";
import Image from "next/image";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { Report, ReportStatus } from "@/lib/types";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  ChevronDown,
  ExternalLink,
  AlertTriangle,
  Check,
  CheckCheck,
  Loader2,
} from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Ruler, ScanText } from "lucide-react";
import { cn } from "@/lib/utils";
import { useToast } from "@/hooks/use-toast";


interface ReportsTableProps {
  reports: Report[];
}

export function ReportsTable({ reports }: ReportsTableProps) {
  return (
    <div className="border rounded-lg">
      <Table>
        <TableHeader>
          <TableRow>
            <TableHead className="w-[100px]">Preview</TableHead>
            <TableHead>Ad Category</TableHead>
            <TableHead>Violations</TableHead>
            <TableHead>Status</TableHead>
            <TableHead>Reported On</TableHead>
            <TableHead>Actions</TableHead>
            <TableHead className="w-[50px]"></TableHead>
          </TableRow>
        </TableHeader>
        <TableBody>
          {reports.map((report) => (
            <ReportRow key={report.id} report={report} />
          ))}
        </TableBody>
      </Table>
    </div>
  );
}

function ReportRow({ report }: { report: Report }) {
  const [isOpen, setIsOpen] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [formattedDate, setFormattedDate] = useState("");
  const { toast } = useToast();

  useEffect(() => {
    if (report.timestamp) {
      setFormattedDate(
        new Date(report.timestamp).toLocaleDateString("en-US", {
          year: "numeric",
          month: "long",
          day: "numeric",
        })
      );
    }
  }, [report.timestamp]);

  const handleStatusUpdate = async (status: 'verified' | 'action_taken') => {
    setIsSubmitting(true);
    try {
      // Simulate async operation
      await new Promise(resolve => setTimeout(resolve, 500));
      const storedReports = localStorage.getItem('reports');
      if (storedReports) {
        let reports: Report[] = JSON.parse(storedReports);
        const reportIndex = reports.findIndex(r => r.id === report.id);
        if (reportIndex !== -1) {
          reports[reportIndex].status = status;
          localStorage.setItem('reports', JSON.stringify(reports));
          window.dispatchEvent(new Event('reportsUpdated'));
          toast({
            title: "✅ Status Updated",
            description: `Report marked as ${status.replace('_', ' ')}.`,
          });
        }
      }
    } catch (error) {
       toast({
        variant: "destructive",
        title: "Update Failed",
        description: "Could not update the report in local storage.",
      });
    } finally {
        setIsSubmitting(false);
    }
  }

  const violationCount = report.violations.length;

  return (
    <>
      <TableRow>
        <TableCell>
          <div className="relative w-24 h-16 rounded-md overflow-hidden border">
            <Image
              src={report.imageUrl}
              alt={`Report ${report.id}`}
              fill
              className="object-cover"
              data-ai-hint="advertisement billboard"
            />
          </div>
        </TableCell>
        <TableCell>
          <Badge variant="secondary">{report.category}</Badge>
        </TableCell>
        <TableCell>
          {violationCount > 0 ? (
            <Badge variant="destructive" className="gap-1.5">
              <AlertTriangle className="h-3.5 w-3.5" />
              {violationCount} {violationCount > 1 ? "violations" : "violation"}
            </Badge>
          ) : (
            <Badge variant="outline">None</Badge>
          )}
        </TableCell>
        <TableCell>
            <StatusBadge status={report.status} />
        </TableCell>
        <TableCell>
          {formattedDate}
        </TableCell>
        <TableCell>
            <ActionButton 
                status={report.status} 
                onUpdate={handleStatusUpdate} 
                isSubmitting={isSubmitting}
            />
        </TableCell>
        <TableCell>
            <Button variant="ghost" size="icon" onClick={() => setIsOpen(!isOpen)} className="transition-transform">
              <ChevronDown className={cn("h-4 w-4 transition-transform", isOpen && "rotate-180")} />
            </Button>
        </TableCell>
      </TableRow>
      {isOpen && (
        <TableRow>
            <TableCell colSpan={7} className="p-0">
                <div className="p-6 bg-muted/50">
                    <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
                        {/* Left Side: Details */}
                        <div className="space-y-6">
                            <Card>
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2 text-lg"><Ruler className="text-primary"/> Dimensions & Location</CardTitle>
                                </CardHeader>
                                <CardContent className="grid grid-cols-2 gap-4 text-sm">
                                    <div className="flex flex-col space-y-1">
                                        <span className="font-medium text-muted-foreground">Size</span>
                                        <span className="font-mono">{report.dimensions.width}m x {report.dimensions.height}m</span>
                                    </div>
                                    <div className="flex flex-col space-y-1">
                                        <span className="font-medium text-muted-foreground">Coordinates</span>
                                        <a href={`https://www.google.com/maps?q=${report.geolocation.latitude},${report.geolocation.longitude}`} target="_blank" rel="noopener noreferrer" className="font-mono flex items-center gap-1.5 hover:underline text-blue-600">
                                            {report.geolocation.latitude.toFixed(4)}, {report.geolocation.longitude.toFixed(4)} <ExternalLink className="h-3.5 w-3.5"/>
                                        </a>
                                    </div>
                                </CardContent>
                            </Card>
                             <Card>
                                <CardHeader>
                                    <CardTitle className="flex items-center gap-2 text-lg"><ScanText className="text-primary"/> Detected Text (OCR)</CardTitle>
                                </CardHeader>
                                <CardContent>
                                    <p className="text-sm font-mono p-4 bg-white rounded-md h-32 overflow-auto border">{report.ocrText || "N/A"}</p>
                                </CardContent>
                            </Card>
                        </div>
                        {/* Right Side: Violations */}
                        <Card className="border-destructive/30 bg-destructive/5">
                             <CardHeader>
                                <CardTitle className="flex items-center gap-2 text-lg text-destructive"><AlertTriangle/> Violation Details</CardTitle>
                            </CardHeader>
                            <CardContent>
                                {violationCount > 0 ? (
                                    <ul className="list-disc list-inside space-y-2">
                                        {report.violations.map((v, i) => <li key={i} className="text-sm text-destructive">{v}</li>)}
                                    </ul>
                                ) : (
                                    <p className="text-sm text-muted-foreground text-center py-8">No violations were flagged in this report.</p>
                                )}
                            </CardContent>
                        </Card>
                    </div>
                </div>
            </TableCell>
        </TableRow>
      )}
    </>
  );
}


function StatusBadge({ status }: { status: ReportStatus }) {
    const statusStyles = {
        new: "bg-blue-100 text-blue-800 border-blue-200",
        verified: "bg-yellow-100 text-yellow-800 border-yellow-200",
        action_taken: "bg-green-100 text-green-800 border-green-200"
    };
    return <Badge className={cn("capitalize", statusStyles[status])}>{status.replace('_', ' ')}</Badge>
}

function ActionButton({ status, onUpdate, isSubmitting }: { status: ReportStatus, onUpdate: (newStatus: 'verified' | 'action_taken') => void, isSubmitting: boolean }) {
    if (status === 'new') {
        return (
            <Button size="sm" variant="outline" onClick={() => onUpdate('verified')} disabled={isSubmitting}>
                {isSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin"/> : <Check className="mr-2 h-4 w-4"/>}
                Verify
            </Button>
        )
    }
    if (status === 'verified') {
        return (
            <Button size="sm" variant="outline" onClick={() => onUpdate('action_taken')} disabled={isSubmitting}>
                 {isSubmitting ? <Loader2 className="mr-2 h-4 w-4 animate-spin"/> : <CheckCheck className="mr-2 h-4 w-4"/>}
                Action Taken
            </Button>
        )
    }
    return <span className="text-sm text-muted-foreground">Completed</span>;
}
