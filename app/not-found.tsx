import Link from "next/link";
import { ArrowLeft } from "lucide-react";

export default function NotFound() {
  return (
    <div className="min-h-screen bg-[#32145F] text-[#FFFFFF] flex flex-col items-center justify-center px-6 text-center">
      <span className="type-kicker text-[#D7C3FF]">404 · Page Not Found</span>
      <h1 className="mt-4 type-editorial text-[#FFFFFF]">Destination Unavailable</h1>
      <p className="mt-4 text-sm text-[#D7C3FF] max-w-md">
        The requested route does not exist in this portfolio experience.
      </p>
      <Link
        href="/"
        className="mt-8 inline-flex items-center gap-2 rounded-full bg-[#FFFFFF] px-6 py-3 text-xs font-semibold uppercase tracking-[0.2em] text-[#32145F] hover:bg-[#F3EDFF] transition-colors"
      >
        <ArrowLeft className="h-4 w-4" />
        <span>Return Home</span>
      </Link>
    </div>
  );
}
