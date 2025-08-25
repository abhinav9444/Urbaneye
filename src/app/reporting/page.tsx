"use client";

import { useState } from "react";
import { Header } from "@/components/urbanye/header";
import { ImageUploader } from "@/components/urbanye/image-uploader";
import { AnalysisPanel } from "@/components/urbanye/analysis-panel";
import type { AnalysisResult } from "@/lib/types";
import { analyzeBillboard } from "@/lib/actions";
import { useToast } from "@/hooks/use-toast";

export default function ReportingPage() {
  const [analysis, setAnalysis] = useState<AnalysisResult | null>(null);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const { toast } = useToast();

  const handleImageAnalysis = async (file: File) => {
    setIsLoading(true);
    setError(null);
    setAnalysis(null);

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = async () => {
      const photoDataUri = reader.result as string;
      setImageUrl(photoDataUri);

      try {
        const result = await analyzeBillboard(photoDataUri);
        if (result.error) {
          throw new Error(result.error);
        }
        setAnalysis(result.data);
      } catch (e: any) {
        const errorMessage = e.message || "An unknown error occurred.";
        setError(errorMessage);
        toast({
          variant: "destructive",
          title: "Analysis Failed",
          description: errorMessage,
        });
      } finally {
        setIsLoading(false);
      }
    };
    reader.onerror = () => {
      const errorMessage = "Failed to read the image file.";
      setError(errorMessage);
      toast({
        variant: "destructive",
        title: "File Error",
        description: errorMessage,
      });
      setIsLoading(false);
    };
  };

  const handleReset = () => {
    setAnalysis(null);
    setImageUrl(null);
    setError(null);
    setIsLoading(false);
  };

  return (
    <div className="flex flex-col min-h-screen bg-background text-foreground">
      <Header />
      <main className="flex-grow container mx-auto px-4 py-8 md:py-12">
        <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 xl:gap-12 items-start">
          <div className="lg:col-span-2 lg:sticky top-28">
            <ImageUploader
              onImageUpload={handleImageAnalysis}
              imageUrl={imageUrl}
              isLoading={isLoading}
              onReset={handleReset}
            />
          </div>
          <div className="lg:col-span-3">
            <AnalysisPanel
              analysis={analysis}
              imageUrl={imageUrl}
              isLoading={isLoading}
              error={error}
            />
          </div>
        </div>
      </main>
    </div>
  );
}
