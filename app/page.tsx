/**
 * Home Page
 * Landing page with link to demo salon
 */

import Link from 'next/link';

export default function HomePage() {
  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-primary-100 flex items-center justify-center px-4">
      <div className="max-w-4xl w-full text-center">
        <h1 className="text-5xl font-bold text-gray-900 mb-4 md:text-6xl">
          Salon Booking Platform
        </h1>
        
        <p className="text-xl text-gray-700 mb-8 max-w-2xl mx-auto">
          Production-grade Next.js 15 application with optimized performance,
          accessibility, and clean architecture
        </p>

        <div className="flex flex-col gap-4 sm:flex-row sm:justify-center mb-12">
          <Link
            href="/salon/1"
            className="rounded-lg bg-primary-600 px-8 py-4 text-lg font-semibold text-white transition-colors hover:bg-primary-700 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2 shadow-lg"
          >
            View Demo Salon
          </Link>
          
          <a
            href="#features"
            className="rounded-lg border-2 border-primary-600 bg-white px-8 py-4 text-lg font-semibold text-primary-600 transition-colors hover:bg-primary-50 focus:outline-none focus:ring-2 focus:ring-primary-500 focus:ring-offset-2"
          >
            Learn More
          </a>
        </div>

        <div id="features" className="grid gap-6 md:grid-cols-3 text-left">
          <div className="rounded-xl bg-white p-6 shadow-md">
            <h3 className="text-lg font-bold text-gray-900 mb-2">
              ⚡ Optimized Performance
            </h3>
            <p className="text-gray-600 text-sm">
              SSG + ISR for static content, CSR with React Query for dynamic data.
              Core Web Vitals optimized.
            </p>
          </div>

          <div className="rounded-xl bg-white p-6 shadow-md">
            <h3 className="text-lg font-bold text-gray-900 mb-2">
              ♿ Full Accessibility
            </h3>
            <p className="text-gray-600 text-sm">
              ARIA labels, keyboard navigation, semantic HTML, focus management.
              WCAG 2.1 compliant.
            </p>
          </div>

          <div className="rounded-xl bg-white p-6 shadow-md">
            <h3 className="text-lg font-bold text-gray-900 mb-2">
              🏗️ Clean Architecture
            </h3>
            <p className="text-gray-600 text-sm">
              SOLID principles, separation of concerns, modular components under 100 lines.
            </p>
          </div>
        </div>

        <div className="mt-12 text-sm text-gray-600">
          <p>Built with Next.js 15 • React 19 • TypeScript • TanStack Query • Tailwind CSS</p>
        </div>
      </div>
    </div>
  );
}
