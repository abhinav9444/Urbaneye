"use client"

import { useMemo } from 'react';
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Report } from "@/lib/types";
import { AlertTriangle, Check, CheckCheck, Sigma, Map } from "lucide-react";
import { HeatmapPlaceholder } from './heatmap-placeholder';

interface AnalyticsDashboardProps {
    reports: Report[];
}

export function AnalyticsDashboard({ reports }: AnalyticsDashboardProps) {

    const stats = useMemo(() => {
        const total = reports.length;
        const newReports = reports.filter(r => r.status === 'new').length;
        const verified = reports.filter(r => r.status === 'verified').length;
        const actionTaken = reports.filter(r => r.status === 'action_taken').length;
        return { total, newReports, verified, actionTaken };
    }, [reports]);

    return (
        <div className='grid grid-cols-1 lg:grid-cols-5 gap-6'>
            <div className="lg:col-span-2 space-y-6">
                <Card>
                    <CardHeader>
                        <CardTitle className="flex items-center gap-3 text-2xl tracking-tight">
                        <div className="p-2 bg-primary/10 rounded-lg text-primary">
                            <Map className="h-6 w-6"/>
                        </div>
                        Analytics Dashboard
                        </CardTitle>
                    </CardHeader>
                    <CardContent className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                        <StatCard title="Total Reports" value={stats.total} icon={<Sigma />} />
                        <StatCard title="New Reports" value={stats.newReports} icon={<AlertTriangle />} className="text-blue-600" />
                        <StatCard title="Verified" value={stats.verified} icon={<Check />} className="text-yellow-600" />
                        <StatCard title="Action Taken" value={stats.actionTaken} icon={<CheckCheck />} className="text-green-600" />
                    </CardContent>
                </Card>
            </div>
            <div className="lg:col-span-3 min-h-[300px] lg:min-h-full">
                <Card className="h-full w-full">
                   <CardContent className='p-2 h-full'>
                      <HeatmapPlaceholder />
                   </CardContent>
                </Card>
            </div>
        </div>
    );
}

interface StatCardProps {
    title: string;
    value: number;
    icon: React.ReactNode;
    className?: string;
}

function StatCard({ title, value, icon, className }: StatCardProps) {
    return (
        <Card className="p-4 flex flex-col justify-between bg-muted/50 border-transparent hover:border-primary/20 transition-colors">
            <div className="flex items-center justify-between text-muted-foreground">
                <p className="text-sm font-medium">{title}</p>
                <div className={className}>{icon}</div>
            </div>
            <p className="text-3xl font-bold mt-2">{value}</p>
        </Card>
    );
}
