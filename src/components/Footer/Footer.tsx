// components/Footer/Footer.tsx
'use client';

export default function Footer() {
  return (
    <footer
      style={{ backgroundColor: '#0c1816ff' }}
      className="text-gray-300 py-6"
    >
      <div className="max-w-6xl mx-auto px-4 flex flex-col items-center text-center space-y-2">
        
        {/* Logo / Brand */}
        <h1 className="text-2xl font-extrabold text-white flex items-center space-x-1">
          <span>Nextra</span>
          <span className="text-sm font-normal text-gray-400">™</span>
        </h1>

        {/* Short description */}
        <p className="text-gray-400 text-sm max-w-md">
          Nextra is a simple, modern e-commerce platform built to help you launch 
          your online store quickly and efficiently. Focus on selling, we'll handle the rest.
        </p>

        {/* Copyright */}
        <p className="text-gray-500 text-xs mt-2">
          &copy; {new Date().getFullYear()} Nextra. All rights reserved.
        </p>
      </div>
    </footer>
  );
}
