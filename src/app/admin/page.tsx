"use client";

import { useState, useEffect } from 'react';
import { AdminPage } from "@/components/urbanye/admin-page";
import { Header } from "@/components/urbanye/header";
import { Report } from "@/lib/types";
import { Skeleton } from '@/components/ui/skeleton';
import { AnalyticsDashboard } from '@/components/urbanye/analytics-dashboard';

export default function AdminPortal() {
  const [reports, setReports] = useState<Report[]>([]);
  const [isLoading, setIsLoading] = useState(true);

  useEffect(() => {
    // Function to load reports from localStorage
    const loadReports = () => {
      const storedReports = localStorage.getItem("reports");
      if (storedReports) {
        const parsedReports: Report[] = JSON.parse(storedReports);
        // Sort by timestamp descending
        parsedReports.sort((a, b) => new Date(b.timestamp).getTime() - new Date(a.timestamp).getTime());
        setReports(parsedReports);
      }
      setIsLoading(false);
    };

    loadReports();
    
    // Listen for custom event to reload reports when they change
    const handleStorageChange = () => loadReports();
    window.addEventListener('reportsUpdated', handleStorageChange);

    return () => {
      window.removeEventListener('reportsUpdated', handleStorageChange);
    };
  }, []);

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8 md:py-12 space-y-8">
        {isLoading ? <AnalyticsSkeleton/> : <AnalyticsDashboard reports={reports} />}
        {isLoading ? <AdminPageSkeleton/> : <AdminPage reports={reports} />}
      </main>
    </div>
  );
}

const AdminPageSkeleton = () => (
  <div className="space-y-4">
    <div className="space-y-2">
      <Skeleton className="h-8 w-1/3" />
      <Skeleton className="h-4 w-1/2" />
    </div>
    <Skeleton className="h-96 w-full" />
  </div>
);

const AnalyticsSkeleton = () => (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
        <Skeleton className="h-24 w-full" />
        <Skeleton className="h-24 w-full" />
        <Skeleton className="h-24 w-full" />
        <Skeleton className="h-24 w-full" />
    </div>
)
