import { Shield, Camera } from "lucide-react";
import Link from "next/link";
import { Button } from "@/components/ui/button";

export function Header() {
  return (
    <header className="bg-background/80 border-b sticky top-0 z-20 backdrop-blur-sm">
      <div className="container mx-auto px-4 py-3 flex items-center justify-between">
        <Link href="/" className="flex items-center gap-3 group">
          <div className="bg-primary text-primary-foreground p-2 rounded-lg group-hover:bg-primary/90 transition-colors">
            <Shield className="h-6 w-6" />
          </div>
          <h1 className="text-2xl font-bold tracking-tighter">
            Billboard Monitor
          </h1>
        </Link>
        <div className="flex items-center gap-2">
           <Link href="/admin">
              <Button variant="outline" size="sm" className="hidden sm:flex">
                  <Shield className="mr-2 h-4 w-4"/>
                  Admin Portal
              </Button>
           </Link>
           <Link href="/reporting">
              <Button size="sm">
                  <Camera className="mr-2 h-4 w-4"/>
                  Start Reporting
              </Button>
           </Link>
        </div>
      </div>
    </header>
  );
}
