import Link from "next/link";
import { FileText } from "lucide-react";

export default function HeroSection() {
  return (
    <section className="bg-[#041E42] text-white pt-12 pb-16 px-4 sm:px-6 lg:px-8">
      <div className="max-w-4xl mx-auto">
        <div className="inline-flex items-center space-x-2 bg-[#1A7B72]/20 border border-[#1A7B72]/40 rounded-full px-3 py-1 mb-6">
          <FileText className="w-4 h-4 text-[#1A7B72]" />
          <span className="text-sm font-medium text-[#1A7B72]">NHS Pharmacy Application · CAS-402078-C9T6W4</span>
        </div>
        
        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold tracking-tight mb-6 leading-tight">
          Pharmacy care <span className="text-[#1A7B72] italic">when you need it</span> — evenings, weekends and Bank Holidays
        </h1>
        
        <p className="text-lg sm:text-xl text-white/80 max-w-2xl mb-10 leading-relaxed">
          OH Pharma is applying to open a full NHS community pharmacy at Unit 39, Chatham Dockside. No pharmacy currently exists at this location — and no pharmacy in Chatham is open on Sundays.
        </p>
        
        <div className="flex flex-col sm:flex-row gap-4">
          <Link 
            href="#survey"
            className="inline-flex items-center justify-center px-8 py-3 rounded-md bg-[#F6B128] text-[#041E42] font-semibold hover:bg-[#F6B128]/90 transition-colors"
          >
            Share Your View
          </Link>
          <Link 
            href="#infrastructure"
            className="inline-flex items-center justify-center px-8 py-3 rounded-md border border-white/30 text-white font-semibold hover:bg-white/10 transition-colors"
          >
            Why This Matters
          </Link>
        </div>
      </div>
    </section>
  );
}
