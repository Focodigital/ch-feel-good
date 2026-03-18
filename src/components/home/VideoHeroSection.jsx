import React from 'react';
import { motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';

export default function VideoHeroSection() {
  const { data: siteContents = [] } = useQuery({
    queryKey: ['site-content-video'],
    queryFn: () => base44.entities.SiteContent.list(),
  });

  const videoEmbedCode = siteContents.find(c => c.section_key === 'video_embed')?.value || '<iframe width="560" height="315" src="https://www.youtube.com/embed/eAZknIjJ5oI?si=SGg7Iqlta8p9oD3e" title="YouTube video player" frameborder="0" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" referrerpolicy="strict-origin-when-cross-origin" allowfullscreen></iframe>';

  return (
    <section className="relative py-24 md:py-32 bg-gradient-to-br from-[#2D8B5E] via-[#1B5E3B] to-[#0F3A24] overflow-hidden" aria-label="Vídeo Feel Good">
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
            <div className="relative w-[320px] md:w-[480px] lg:w-[560px] aspect-video">
              {/* Organic shape container */}
              <div 
                className="absolute inset-0 overflow-hidden bg-black/20 backdrop-blur-sm shadow-2xl"
                style={{
                  borderRadius: "40% 60% 60% 40% / 50% 50% 50% 50%",
                }}
              >
                <iframe
                  width="100%"
                  height="100%"
                  src="https://www.youtube.com/embed/eAZknIjJ5oI?autoplay=1&mute=1&controls=1&showinfo=0&modestbranding=1&loop=1&playlist=eAZknIjJ5oI&rel=0&enablejsapi=1"
                  title="Vídeo institucional Feel Good - Feel Good, Feel The Moment"
                  frameBorder="0"
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                  className="w-full h-full object-cover"
                  aria-label="Vídeo institucional Feel Good no YouTube"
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