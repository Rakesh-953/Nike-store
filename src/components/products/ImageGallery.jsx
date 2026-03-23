'use client';

import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Image from 'next/image';

const ImageGallery = ({ images = [] }) => {
  const [selectedImage, setSelectedImage] = useState((images && images.length > 0) ? images[0] : null);

  if (!images || images.length === 0) {
    return (
      <div className="w-full aspect-square bg-nike-grey/10 flex items-center justify-center font-outfit text-nike-grey">
        Image unavailable
      </div>
    );
  }

  return (
    <div className="flex flex-col-reverse lg:flex-row gap-6">
      {/* Thumbnails */}
      <div className="flex lg:flex-col gap-4 overflow-x-auto lg:overflow-visible pb-4 lg:pb-0">
        {images.map((img, i) => (
          <button 
            key={i} 
            onClick={() => setSelectedImage(img)}
            className={`relative w-20 h-20 sm:w-24 sm:h-24 flex-shrink-0 bg-nike-grey/10 overflow-hidden ring-1 ${
              selectedImage === img ? 'ring-nike-black dark:ring-nike-white' : 'ring-transparent opacity-60'
            } transition-all`}
          >
            <Image src={img} alt={`Thumbnail ${i}`} fill sizes="(max-width: 640px) 80px, 96px" className="object-cover" />
          </button>
        ))}
      </div>

      {/* Main Image */}
      <div className="flex-grow aspect-square sm:aspect-[4/5] bg-nike-grey/10 overflow-hidden relative group">
        <AnimatePresence mode='wait'>
          <motion.div 
            key={selectedImage}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="absolute inset-0"
          >
            <Image src={selectedImage} alt="Main Image" fill sizes="(max-width: 1024px) 100vw, 50vw" priority className="object-cover" />
          </motion.div>
        </AnimatePresence>
        
        {/* Zoom indicator placeholder */}
        <div className="absolute inset-0 bg-nike-black/5 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none flex items-center justify-center">
          <span className="font-inter font-bold uppercase text-[10px] bg-nike-white px-4 py-2 text-nike-black shadow-lg">View Full Resolution</span>
        </div>
      </div>
    </div>
  );
};

export default ImageGallery;
