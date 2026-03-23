'use client';

import React from 'react';
import Image from 'next/image';

const Logo = ({ className = "h-8 w-20" }) => {
  return (
    <div className={`flex items-center relative ${className}`}>
      <Image 
        src="/nike-logo.jpg" 
        alt="Nike Logo" 
        fill
        priority
        className="object-contain"
      />
    </div>
  );
};

export default Logo;
