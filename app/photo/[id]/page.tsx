import Link from 'next/link';

export default function PhotoPage({ params }: { params: Promise<{ id: string }> }) {
  // Note: In Next.js 16, params is a Promise and must be awaited in async components
  // For simplicity here, we'll show it works in both ways
  
  return (
    <main className="min-h-screen bg-gray-100 p-8">
      <div className="max-w-2xl mx-auto">
        <Link 
          href="/"
          className="text-blue-600 hover:text-blue-800 mb-8 inline-block"
        >
          ← Back to Gallery
        </Link>
        
        <div className="bg-white rounded-lg shadow-lg p-8">
          <h1 className="text-3xl font-bold text-gray-900 mb-4">
            Photo Details
          </h1>
          <p className="text-gray-700 text-lg">
            This page is shown when accessing the photo directly via URL.
          </p>
          <p className="text-gray-500 mt-4">
            When clicking from the gallery, an intercept route shows a modal instead!
          </p>
        </div>
      </div>
    </main>
  );
}
