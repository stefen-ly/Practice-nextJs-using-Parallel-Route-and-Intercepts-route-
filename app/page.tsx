'use client';

import { useState } from 'react';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import { Separator } from '@/components/ui/separator';

const photos = Array.from({ length: 6 }, (_, i) => i + 1);

export default function Gallery() {
  const [selectedPhotoId, setSelectedPhotoId] = useState<number | null>(null);

  return (
    <main className="min-h-screen bg-background p-8 md:p-12">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-16">
          <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4">
            Photo Gallery
          </h1>
          <p className="text-muted-foreground text-lg max-w-2xl">
            Explore our collection of stunning photographs. Click on any image to view more details.
          </p>
          <Separator className="mt-6 w-20 h-1 bg-primary" />
        </div>

        {/* Grid of photos */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {photos.map((photoId) => (
            <button
              key={photoId}
              onClick={() => setSelectedPhotoId(photoId)}
              className="group relative overflow-hidden rounded-xl"
            >
              <div className="relative bg-gradient-to-br from-secondary to-secondary/80 rounded-xl aspect-square flex items-center justify-center cursor-pointer shadow-lg transition-all duration-300 hover:shadow-2xl hover:scale-105 border border-border/50">
                {/* Background gradient effect */}
                <div className="absolute inset-0 bg-gradient-to-t from-black/20 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300" />

                {/* Number display */}
                <span className="text-7xl font-bold text-foreground/30 relative z-10 group-hover:text-primary transition-colors duration-300">
                  {photoId}
                </span>

                {/* Overlay on hover */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-300 rounded-xl" />
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Dialog Modal */}
      <Dialog open={selectedPhotoId !== null} onOpenChange={(open) => !open && setSelectedPhotoId(null)}>
        <DialogContent className="sm:max-w-md">
          <DialogHeader>
            <DialogTitle className="text-2xl">Photo ID</DialogTitle>
          </DialogHeader>
          <Separator />
          <div className="space-y-6 py-4">
            <div className="flex items-center justify-center">
              <div className="relative bg-gradient-to-br from-primary/20 to-primary/10 rounded-lg p-12 border border-primary/20">
                <span className="text-6xl font-bold text-primary">
                  {selectedPhotoId}
                </span>
              </div>
            </div>
            <p className="text-lg text-muted-foreground text-center">
              Hello {selectedPhotoId}
            </p>
            <Button
              onClick={() => setSelectedPhotoId(null)}
              variant="outline"
              className="w-full"
            >
              Close
            </Button>
          </div>
        </DialogContent>
      </Dialog>
    </main>
  );
}
