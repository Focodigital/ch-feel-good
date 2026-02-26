import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { Play } from 'lucide-react';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';

export default function VideoHeroSection() {
  const [isPlaying, setIsPlaying] = useState(false);
  const videoRef = useRef(null);

  const { data: siteContents = [] } = useQuery({
    queryKey: ['site-content-video'],
    queryFn: () => base44.entities.SiteContent.list(),
  });

  const videoUrl = siteContents.find(c => c.section_key === 'video_url')?.value || 'https://www.youtube.com/embed/eAZknIjJ5oI';
  const videoThumbnail = siteContents.find(c => c.section_key === 'video_thumbnail')?.value || 'https://img.youtube.com/vi/eAZknIjJ5oI/maxresdefault.jpg';

  const handlePlay = () => {
    if (videoRef.current) {
      videoRef.current.play();
      setIsPlaying(true);
    }
  };

  // Extrai ID do YouTube se for URL do YouTube
  const getYouTubeEmbedUrl = (url) => {
    const youtubeRegex = /(?:youtube\.com\/(?:[^\/]+\/.+\/|(?:v|e(?:mbed)?)\/|.*[?&]v=)|youtu\.be\/)([^"&?\/\s]{11})/;
    const match = url?.match(youtubeRegex);
    if (match && match[1]) {
      return `https://www.youtube.com/embed/${match[1]}?autoplay=1&controls=1&modestbranding=1&rel=0`;
    }
    return url;
  };

  const isYouTube = videoUrl?.includes('youtube') || videoUrl?.includes('youtu.be');
  const embedUrl = isYouTube ? getYouTubeEmbedUrl(videoUrl) : videoUrl;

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
                {isYouTube ? (
                  <>
                    {!isPlaying && (
                      <div className="absolute inset-0 cursor-pointer group" onClick={handlePlay}>
                        <img 
                          src={videoThumbnail} 
                          alt="Video thumbnail" 
                          className="w-full h-full object-cover"
                        />
                        <div className="absolute inset-0 flex items-center justify-center bg-black/30">
                          <div className="bg-white/90 rounded-full p-6 md:p-8 group-hover:bg-white group-hover:scale-110 transition-all duration-300 shadow-2xl">
                            <Play className="w-8 h-8 md:w-12 md:h-12 text-[#1B5E3B] fill-[#1B5E3B]" />
                          </div>
                        </div>
                      </div>
                    )}
                    {isPlaying && (
                      <iframe
                        width="100%"
                        height="100%"
                        src={embedUrl}
                        title="Feel Good Video"
                        allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                        allowFullScreen
                        className="w-full h-full"
                      />
                    )}
                  </>
                ) : (
                  <>
                    <video
                      ref={videoRef}
                      className="w-full h-full object-cover"
                      controls={isPlaying}
                      poster={videoThumbnail}
                      onPlay={() => setIsPlaying(true)}
                    >
                      <source src={embedUrl} type="video/mp4" />
                    </video>
                    {!isPlaying && (
                      <div className="absolute inset-0 flex items-center justify-center bg-black/30 cursor-pointer group"
                        onClick={handlePlay}>
                        <div className="bg-white/90 rounded-full p-6 md:p-8 group-hover:bg-white group-hover:scale-110 transition-all duration-300 shadow-2xl">
                          <Play className="w-8 h-8 md:w-12 md:h-12 text-[#1B5E3B] fill-[#1B5E3B]" />
                        </div>
                      </div>
                    )}
                  </>
                )}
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