/**
 * Error Boundary for Salon Detail Page
 * Handles errors with recovery options
 * Provides good UX even when things go wrong
 */

'use client';

import { useEffect } from 'react';
import { AlertCircle } from 'lucide-react';

interface ErrorProps {
  error: Error & { digest?: string };
  reset: () => void;
}

export default function Error({ error, reset }: ErrorProps) {
  useEffect(() => {
    // Log error to error reporting service
    console.error('Salon page error:', error);
  }, [error]);

  return (
    <div className="min-h-screen bg-gray-50 flex items-center justify-center px-4">
      <div className="max-w-md w-full">
        <div className="rounded-xl bg-white p-8 shadow-lg text-center">
          <div className="mb-4 flex justify-center">
            <div className="rounded-full bg-red-100 p-3">
              <AlertCircle className="h-8 w-8 text-red-600" aria-hidden="true" />
            </div>
          </div>
          
          <h1 className="mb-2 text-2xl font-bold text-gray-900">
            Something went wrong
          </h1>
          
          <p className="mb-6 text-gray-600">
            We encountered an error while loading this page. This might be temporary.
          </p>

          {process.env.NODE_ENV === 'development' && (
            <div className="mb-6 rounded-lg bg-gray-50 p-4 text-left">
              <p className="text-xs font-mono text-red-600">
                {error.message}
              </p>
            </div>
          )}

          <div className="flex flex-col gap-3 sm:flex-row sm:justify-center">
            <button
              onClick={reset}
              className="rounded-lg bg-primary-600 px-6 py-3 font-semibold text-white transition-colors hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
            >
              Try Again
            </button>
            
            <a
              href="/"
              className="rounded-lg border border-gray-300 bg-white px-6 py-3 font-semibold text-gray-700 transition-colors hover:bg-gray-50 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
            >
              Go Home
            </a>
          </div>
        </div>
      </div>
    </div>
  );
}
