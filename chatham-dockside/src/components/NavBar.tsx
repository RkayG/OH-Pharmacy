'use client';

import { useState } from 'react';

export default function NavBar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div className="bg-white px-5 flex items-center justify-between h-[60px] sticky top-0 z-50 border-b border-gray-100 shadow-sm">
        <div className="h-[40px] flex items-center">
          <img src="/images/oh-logo.png" alt="OH Pharma Logo" className="h-full w-auto object-contain" />
        </div>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex gap-6">
          <a href="#hours" className="text-gray-600 hover:text-[#0E7C7B] text-sm font-semibold transition-colors">Hours</a>
          <a href="#infrastructure" className="text-gray-600 hover:text-[#0E7C7B] text-sm font-semibold transition-colors">Services</a>
          <a href="#infrastructure" className="text-gray-600 hover:text-[#0E7C7B] text-sm font-semibold transition-colors">Consultation Rooms</a>
          <a href="#survey" className="text-gray-600 hover:text-[#0E7C7B] text-sm font-semibold transition-colors">Survey</a>
        </div>

        {/* Mobile Hamburger Icon */}
        <button className="md:hidden text-[#0D2B45] p-2 hover:bg-gray-50 rounded" onClick={() => setIsOpen(!isOpen)}>
          {isOpen ? (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          ) : (
             <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
          )}
        </button>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="md:hidden bg-white fixed top-[60px] left-0 w-full p-4 flex flex-col gap-2 z-40 border-b border-gray-100 shadow-md">
          <a href="#hours" onClick={() => setIsOpen(false)} className="text-[#0D2B45] text-base font-semibold py-3 border-b border-gray-100 hover:text-[#0E7C7B] transition-colors">Hours</a>
          <a href="#infrastructure" onClick={() => setIsOpen(false)} className="text-[#0D2B45] text-base font-semibold py-3 border-b border-gray-100 hover:text-[#0E7C7B] transition-colors">Services</a>
          <a href="#infrastructure" onClick={() => setIsOpen(false)} className="text-[#0D2B45] text-base font-semibold py-3 border-b border-gray-100 hover:text-[#0E7C7B] transition-colors">Consultation Rooms</a>
          <a href="#survey" onClick={() => setIsOpen(false)} className="text-[#0D2B45] text-base font-semibold py-3 hover:text-[#0E7C7B] transition-colors">Survey</a>
        </div>
      )}
    </>
  );
}
