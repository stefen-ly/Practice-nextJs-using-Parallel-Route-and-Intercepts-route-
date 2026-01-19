'use client';

import { useRouter } from 'next/navigation';
import { useState, useEffect } from 'react';

interface PhotoModalProps {
  params: Promise<{ id: string }>;
}

export default function PhotoModal({ params }: PhotoModalProps) {
  const router = useRouter();
  const [id, setId] = useState<string>('');

  useEffect(() => {
    params.then(p => setId(p.id));
  }, [params]);

  return (
    <div 
      className="fixed inset-0 bg-black/50 flex items-center justify-center z-50"
      onClick={() => router.back()}
    >
      <div 
        className="bg-white rounded-lg p-8 max-w-md w-full shadow-xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex justify-between items-center mb-4">
          <h2 className="text-2xl font-bold text-gray-900">Photo ID</h2>
          <button
            onClick={() => router.back()}
            className="text-gray-500 hover:text-gray-700 text-2xl font-bold"
            aria-label="Close modal"
          >
            ✕
          </button>
        </div>
        
        <div className="text-gray-700 text-lg">
          Hello {id}
        </div>
      </div>
    </div>
  );
}
