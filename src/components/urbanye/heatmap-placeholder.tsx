import Image from 'next/image';
import { Card, CardContent } from '@/components/ui/card';
import { Map } from 'lucide-react';

export function HeatmapPlaceholder() {
  return (
    <div className="relative h-full w-full rounded-lg overflow-hidden bg-muted flex items-center justify-center">
       <Image
          src="https://placehold.co/800x600.png"
          alt="Map Placeholder"
          fill
          className="object-cover opacity-30"
          data-ai-hint="world map"
        />
      <div className="z-10 text-center p-4 rounded-lg bg-background/80 backdrop-blur-sm">
        <Map className="mx-auto h-10 w-10 text-primary mb-2" />
        <h3 className="font-semibold text-lg text-foreground">Report Hotspots</h3>
        <p className="text-muted-foreground text-sm">
          An interactive heatmap of report locations will be displayed here.
        </p>
      </div>
    </div>
  );
}
