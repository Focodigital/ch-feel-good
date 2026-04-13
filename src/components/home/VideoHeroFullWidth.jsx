import React, { useState } from 'react';
import { Play } from 'lucide-react';

export default function VideoHeroFullWidth() {
  const [isPlaying, setIsPlaying] = useState(false);
  const thumbnailUrl = 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/c95b334c5_img-thumb-video.jpg';
  const videoId = 'bjH0FixTXII';

  return (
    <section id="feel-the-moment" className="w-full aspect-video bg-black relative overflow-hidden">
      {!isPlaying ? (
        <div
          className="relative w-full h-full cursor-pointer group"
          onClick={() => setIsPlaying(true)}
        >
          <img
            src={thumbnailUrl}
            alt="Video thumbnail"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-black/20 group-hover:bg-black/30 transition-colors flex items-center justify-center">
            <div className="w-20 h-20 bg-white rounded-full flex items-center justify-center group-hover:scale-110 transition-transform">
              <Play className="w-8 h-8 text-black fill-black ml-1" />
            </div>
          </div>
        </div>
      ) : (
        <iframe
          width="100%"
          height="100%"
          src={`https://www.youtube.com/embed/${videoId}?autoplay=1&modestbranding=1&rel=0&fs=1&showinfo=0`}
          title="Feel Good Video"
          frameBorder="0"
          allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
          allowFullScreen
          className="w-full h-full"
        />
      )}
    </section>
  );
}