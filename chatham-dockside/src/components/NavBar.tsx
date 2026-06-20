import Link from "next/link";

export default function NavBar() {
  return (
    <nav className="sticky top-0 z-50 w-full bg-[#041E42] border-b border-white/10">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex-shrink-0 flex items-center">
            <Link href="/" className="text-[#F6B128] font-bold text-xl tracking-tight">
              OH Pharma
            </Link>
          </div>
          <div className="hidden sm:flex sm:space-x-8">
            <Link href="#hours" className="text-white/90 hover:text-white text-sm font-medium transition-colors">
              Hours
            </Link>
            <Link href="#services" className="text-white/90 hover:text-white text-sm font-medium transition-colors">
              Services
            </Link>
            <Link href="#infrastructure" className="text-white/90 hover:text-white text-sm font-medium transition-colors">
              Consultation Rooms
            </Link>
            <Link href="#survey" className="text-white/90 hover:text-white text-sm font-medium transition-colors">
              Survey
            </Link>
          </div>
        </div>
      </div>
    </nav>
  );
}
