"use client";

import { useRef, useState, type DragEvent } from "react";
import Image from "next/image";
import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Input } from "@/components/ui/input";
import { Camera, FileUp, Loader2, RefreshCw } from "lucide-react";
import { cn } from "@/lib/utils";

interface ImageUploaderProps {
  onImageUpload: (file: File) => void;
  imageUrl: string | null;
  isLoading: boolean;
  onReset: () => void;
}

export function ImageUploader({ onImageUpload, imageUrl, isLoading, onReset }: ImageUploaderProps) {
  const [isDragging, setIsDragging] = useState(false);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const handleFileChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      onImageUpload(file);
    }
  };

  const handleDrop = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    setIsDragging(false);
    const file = event.dataTransfer.files?.[0];
    if (file && file.type.startsWith("image/")) {
      onImageUpload(file);
    }
  };

  const handleDragEvents = (event: DragEvent<HTMLDivElement>) => {
    event.preventDefault();
    event.stopPropagation();
    if (event.type === "dragenter" || event.type === "dragover") {
      setIsDragging(true);
    } else if (event.type === "dragleave") {
      setIsDragging(false);
    }
  };

  return (
    <Card className="w-full shadow-lg border-primary/20">
      <CardHeader>
        <CardTitle className="tracking-tight flex items-center gap-2"><span className="bg-primary text-primary-foreground rounded-full h-8 w-8 flex items-center justify-center font-bold text-sm">1</span> Capture Billboard</CardTitle>
        <CardDescription>Upload a photo of a billboard for instant analysis of its content and dimensions.</CardDescription>
      </CardHeader>
      <CardContent className="p-6 pt-0">
        {imageUrl ? (
          <div className="relative w-full aspect-video rounded-lg overflow-hidden group shadow-md mb-4 border">
            <Image
              src={imageUrl}
              alt="Uploaded Billboard"
              fill
              className="object-cover transition-transform duration-300 group-hover:scale-105"
            />
            {isLoading && (
              <div className="absolute inset-0 bg-black/70 flex flex-col items-center justify-center gap-4 text-primary-foreground transition-opacity">
                <Loader2 className="h-8 w-8 animate-spin text-accent" />
                <p className="text-lg font-semibold tracking-wide">Analyzing...</p>
              </div>
            )}
          </div>
        ) : (
          <div
            className={cn(
              "flex flex-col items-center justify-center w-full min-h-[250px] border-2 border-dashed rounded-lg cursor-pointer transition-colors mb-4 bg-background/50",
              isDragging ? "border-primary bg-primary/10" : "border-border hover:border-primary/50"
            )}
            onClick={() => fileInputRef.current?.click()}
            onDrop={handleDrop}
            onDragEnter={handleDragEvents}
            onDragLeave={handleDragEvents}
            onDragOver={handleDragEvents}
          >
            <div className="flex flex-col items-center justify-center pt-5 pb-6 text-center">
              <Camera className="w-10 h-10 mb-4 text-muted-foreground" />
              <p className="mb-2 text-base font-semibold">
                Tap to upload or drag & drop
              </p>
              <p className="text-xs text-muted-foreground">
                PNG, JPG, or WEBP (max 15MB)
              </p>
            </div>
            <Input
              ref={fileInputRef}
              id="file-upload"
              type="file"
              className="hidden"
              onChange={handleFileChange}
              accept="image/png, image/jpeg, image/webp"
              disabled={isLoading}
            />
          </div>
        )}
        <div className="flex gap-2">
            <Button
              onClick={() => fileInputRef.current?.click()}
              className="w-full"
              disabled={isLoading || !!imageUrl}
              variant="default"
              aria-label="Upload billboard image"
            >
              <FileUp />
              Upload Image
            </Button>
            <Button
                onClick={onReset}
                className="w-full"
                disabled={isLoading || !imageUrl}
                variant="outline"
                aria-label="Analyze another billboard"
              >
              <RefreshCw />
              Reset
            </Button>
        </div>
      </CardContent>
    </Card>
  );
}
