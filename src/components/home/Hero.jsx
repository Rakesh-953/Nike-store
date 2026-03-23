'use client';

import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';

const Hero = () => {
  const phrases = [
    "Feel the Unreal.",
    "Experience our boldest cushioning innovation yet.",
    "Designed for the athletes of tomorrow."
  ];
  
  const [currentPhrase, setCurrentPhrase] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrentPhrase((prev) => (prev + 1) % phrases.length);
    }, 4000); // Rotate every 4 seconds
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="relative h-screen flex items-center justify-center overflow-hidden">
      {/* Background with cinematic overlay */}
      <div className="absolute inset-0 z-0">
        <div className="absolute inset-0 bg-gradient-to-t from-nike-black via-transparent to-transparent z-10" />
        <div className="absolute inset-0 bg-nike-black/20 z-10" />
        <div className="absolute inset-0 overflow-hidden w-full h-full text-nike-black bg-nike-black">
          <iframe
            src="https://www.youtube.com/embed/Bcpu-jqAL6w?autoplay=1&mute=1&loop=1&playlist=Bcpu-jqAL6w&controls=0&showinfo=0&rel=0&modestbranding=1&playsinline=1"
            title="Nike Background Video"
            className="absolute top-1/2 left-1/2 w-[100vw] h-[56.25vw] min-h-[100vh] min-w-[177.77vh] -translate-x-1/2 -translate-y-1/2 pointer-events-none opacity-90"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          />
        </div>
      </div>

      {/* Content */}
      <div className="container mx-auto px-6 relative z-20 text-center text-nike-white">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: 'easeOut' }}
        >
          <span className="font-outfit font-bold uppercase tracking-[0.3em] text-xs md:text-sm mb-4 block text-nike-accent">
            New Arrival: Air Max Dn
          </span>
          <h1 className="font-inter font-black text-6xl md:text-9xl uppercase tracking-tighter leading-[0.8] mb-8">
            The Next <br /> Generation
          </h1>
          <div className="font-outfit text-lg md:text-xl max-w-2xl mx-auto mb-10 text-nike-grey/80 h-16 md:h-8 relative flex justify-center items-center overflow-hidden">
            <AnimatePresence mode="wait">
              <motion.p
                key={currentPhrase}
                initial={{ opacity: 0, x: -50 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: 50 }}
                transition={{ duration: 0.6, ease: 'easeInOut' }}
                className="absolute text-center w-full"
              >
                {phrases[currentPhrase]}
              </motion.p>
            </AnimatePresence>
          </div>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <Link href="/products" className="group relative px-10 py-4 bg-nike-white text-nike-black font-inter font-bold uppercase tracking-widest text-sm overflow-hidden transition-all hover:pr-14">
              <span className="relative z-10">Shop Now</span>
              <span className="absolute right-4 top-1/2 -translate-y-1/2 opacity-0 group-hover:opacity-100 transition-all font-bold">→</span>
            </Link>
            <Link href="/products" className="px-10 py-4 border border-nike-white text-nike-white font-inter font-bold uppercase tracking-widest text-sm hover:bg-nike-white hover:text-nike-black transition-all">
              Learn More
            </Link>
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div 
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1, duration: 1 }}
        className="absolute bottom-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="font-outfit text-[10px] uppercase tracking-widest text-nike-grey">Scroll</span>
        <div className="w-[1px] h-12 bg-gradient-to-b from-nike-grey to-transparent" />
      </motion.div>
    </section>
  );
};

export default Hero;
