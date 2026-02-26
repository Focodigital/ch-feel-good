import React from 'react';
import { motion } from 'framer-motion';

export default function VideoHeroSection() {
  return (
    <section className="relative py-24 md:py-32 bg-gradient-to-br from-[#2D8B5E] via-[#1B5E3B] to-[#0F3A24] overflow-hidden">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex items-center justify-between gap-8 md:gap-16">
          {/* Left text */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="hidden lg:block flex-1"
          >
            <h2 className="font-playfair text-4xl xl:text-5xl font-bold text-white text-right">
              Feel Good.
            </h2>
          </motion.div>

          {/* Video in organic shape */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.8 }}
            className="relative flex-shrink-0"
          >
            <div className="relative w-[280px] md:w-[400px] lg:w-[500px] aspect-[4/3]">
              {/* Organic shape container */}
              <div 
                className="absolute inset-0 overflow-hidden bg-white/10 backdrop-blur-sm shadow-2xl"
                style={{
                  borderRadius: "40% 60% 60% 40% / 50% 50% 50% 50%",
                }}
              >
                <iframe
                  width="100%"
                  height="100%"
                  src="https://www.youtube.com/embed/eAZknIjJ5oI?autoplay=1&mute=1&controls=1&modestbranding=1&rel=0"
                  title="Feel Good Video"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                  className="w-full h-full"
                />
              </div>
            </div>
          </motion.div>

          {/* Right text */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
            className="hidden lg:block flex-1"
          >
            <h2 className="font-playfair text-4xl xl:text-5xl font-bold text-white text-left">
              Feel The Moment.
            </h2>
          </motion.div>
        </div>

        {/* Mobile texts */}
        <div className="lg:hidden mt-8 text-center space-y-2">
          <h2 className="font-playfair text-3xl font-bold text-white">
            Feel Good.
          </h2>
          <h2 className="font-playfair text-3xl font-bold text-white">
            Feel The Moment.
          </h2>
        </div>
      </div>
    </section>
  );
}