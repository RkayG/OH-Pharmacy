'use client';

import { useState } from 'react';

export default function NavBar() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div style={{ background: '#0D2B45', padding: '0 1.25rem', display: 'flex', alignItems: 'center', justifyContent: 'space-between', height: '60px', position: 'sticky', top: 0, zIndex: 50 }}>
        <div style={{ height: '40px', display: 'flex', alignItems: 'center' }}>
          <img src="/images/oh-logo.png" alt="OH Pharma Logo" style={{ height: '100%', width: 'auto', objectFit: 'contain' }} />
        </div>
        
        {/* Desktop Menu */}
        <div className="hidden md:flex" style={{ gap: '1.5rem' }}>
          <a href="#hours" style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.85rem', textDecoration: 'none', fontWeight: 500 }}>Hours</a>
          <a href="#infrastructure" style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.85rem', textDecoration: 'none', fontWeight: 500 }}>Services</a>
          <a href="#infrastructure" style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.85rem', textDecoration: 'none', fontWeight: 500 }}>Consultation Rooms</a>
          <a href="#survey" style={{ color: 'rgba(255,255,255,0.8)', fontSize: '0.85rem', textDecoration: 'none', fontWeight: 500 }}>Survey</a>
        </div>

        {/* Mobile Hamburger Icon */}
        <button className="md:hidden" onClick={() => setIsOpen(!isOpen)} style={{ background: 'transparent', border: 'none', color: 'white', cursor: 'pointer', padding: '0.5rem' }}>
          {isOpen ? (
            <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>
          ) : (
             <svg width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><line x1="3" y1="12" x2="21" y2="12"></line><line x1="3" y1="6" x2="21" y2="6"></line><line x1="3" y1="18" x2="21" y2="18"></line></svg>
          )}
        </button>
      </div>

      {/* Mobile Drawer */}
      {isOpen && (
        <div className="md:hidden" style={{ background: '#0b243b', position: 'fixed', top: '60px', left: 0, width: '100%', padding: '1rem', display: 'flex', flexDirection: 'column', gap: '1rem', zIndex: 40, borderBottom: '1px solid rgba(255,255,255,0.1)', boxShadow: '0 4px 6px -1px rgba(0, 0, 0, 0.1)' }}>
          <a href="#hours" onClick={() => setIsOpen(false)} style={{ color: 'rgba(255,255,255,0.9)', fontSize: '1rem', textDecoration: 'none', fontWeight: 500, padding: '0.5rem 0' }}>Hours</a>
          <a href="#infrastructure" onClick={() => setIsOpen(false)} style={{ color: 'rgba(255,255,255,0.9)', fontSize: '1rem', textDecoration: 'none', fontWeight: 500, padding: '0.5rem 0' }}>Services</a>
          <a href="#infrastructure" onClick={() => setIsOpen(false)} style={{ color: 'rgba(255,255,255,0.9)', fontSize: '1rem', textDecoration: 'none', fontWeight: 500, padding: '0.5rem 0' }}>Consultation Rooms</a>
          <a href="#survey" onClick={() => setIsOpen(false)} style={{ color: 'rgba(255,255,255,0.9)', fontSize: '1rem', textDecoration: 'none', fontWeight: 500, padding: '0.5rem 0' }}>Survey</a>
        </div>
      )}
    </>
  );
}
