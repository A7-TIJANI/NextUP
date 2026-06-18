import { Link } from "react-router";
import { Home } from "lucide-react";
import { TrianglePattern } from "../components/TrianglePattern";

export function NotFoundPage() {
  return (
    <div className="min-h-[calc(100vh-4rem)] flex items-center justify-center bg-gradient-to-br from-[#155079] to-[#1a6a9c] relative overflow-hidden">
      <TrianglePattern color="#ffffff" opacity={0.08} density="medium" />
      
      <div className="relative max-w-2xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <h1 className="text-9xl font-bold text-[#dae794] mb-4" style={{ fontFamily: "'Bebas Neue', cursive" }}>404</h1>
        <h2 className="text-4xl sm:text-5xl font-bold text-white mb-4 uppercase" style={{ fontFamily: "'Bebas Neue', cursive", letterSpacing: '0.02em' }}>
          Page Not Found
        </h2>
        <p className="text-lg text-white/90 mb-8">
          The page you're looking for doesn't exist or has been moved.
        </p>
        <Link
          to="/"
          className="inline-flex items-center justify-center px-8 py-4 bg-[#32a3a7] text-white rounded-lg hover:bg-[#2a8b8f] transition-colors uppercase tracking-wide"
          style={{ fontFamily: "'Bebas Neue', cursive", fontSize: '1.1rem' }}
        >
          <Home className="mr-2" size={20} />
          Back to Home
        </Link>
      </div>
    </div>
  );
}