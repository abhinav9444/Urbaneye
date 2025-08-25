"use client"
import Link from "next/link";
import { Header } from "@/components/urbanye/header";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Camera, Users, BarChart, Shield } from "lucide-react";

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />
      <main className="flex-1">
        <section className="container mx-auto px-4 py-16 md:py-24 text-center">
          <h1 className="text-4xl md:text-5xl font-bold tracking-tighter mb-4">
            Combat Unauthorized Billboards
          </h1>
          <p className="max-w-3xl mx-auto text-lg text-muted-foreground mb-8">
            Help make our cities safer and more beautiful by reporting unauthorized billboards.
            Use AI-powered detection to identify violations and contribute to better urban governance.
          </p>
        </section>

        <section className="container mx-auto px-4 pb-16 md:pb-24">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <FeatureCard
              icon={<Camera className="h-8 w-8 text-primary" />}
              title="Smart Detection"
              description="AI-powered analysis of billboard dimensions, placement, and compliance."
            />
            <FeatureCard
              icon={<Users className="h-8 w-8 text-primary" />}
              title="Citizen Engagement"
              description="Gamified reporting system with leaderboards and community recognition."
            />
            <FeatureCard
              icon={<BarChart className="h-8 w-8 text-primary" />}
              title="Real-time Analytics"
              description="Live dashboards and heatmaps for municipal authorities."
            />
          </div>
        </section>

        <section className="bg-card py-16 md:py-24">
          <div className="container mx-auto px-4">
            <div className="bg-primary/90 rounded-xl shadow-lg p-8 md:p-12 text-center flex flex-col items-center">
              <h2 className="text-3xl md:text-4xl font-bold text-primary-foreground mb-4">
                Ready to Make a Difference?
              </h2>
              <p className="max-w-2xl mx-auto text-lg text-primary-foreground/90 mb-8">
                Join thousands of citizens helping improve urban landscapes.
              </p>
              <div className="flex flex-col sm:flex-row items-center gap-4">
                <Link href="/reporting">
                    <Button size="lg" variant="secondary" className="bg-white text-primary hover:bg-white/90">
                        <Camera className="mr-2 h-5 w-5"/>
                        Report a Billboard
                    </Button>
                </Link>
                <Link href="/admin">
                    <Button size="lg" variant="secondary" className="bg-white text-primary hover:bg-white/90">
                        <Shield className="mr-2 h-5 w-5" />
                        Admin Access
                    </Button>
                </Link>
              </div>
            </div>
          </div>
        </section>
      </main>
      <footer className="bg-background">
        <div className="container mx-auto px-4 py-6 text-center text-muted-foreground">
          Team Technauts &copy; {new Date().getFullYear()}
        </div>
      </footer>
    </div>
  );
}

interface FeatureCardProps {
  icon: React.ReactNode;
  title: string;
  description: string;
}

function FeatureCard({ icon, title, description }: FeatureCardProps) {
  return (
    <Card className="text-center p-6 bg-accent border-2 border-accent hover:border-primary/20 hover:shadow-lg transition-all">
      <CardHeader className="flex items-center justify-center mb-4">
        <div className="p-4 bg-background rounded-full">
            {icon}
        </div>
      </CardHeader>
      <CardContent>
        <CardTitle className="text-xl font-semibold mb-2">{title}</CardTitle>
        <p className="text-muted-foreground">{description}</p>
      </CardContent>
    </Card>
  );
}
