import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const LOGO_URL = 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/dcfef3d4d_LogoFeelGood300dpi.png';

const PHRASES = [
  'Viva o momento',
  'A vida é feita de pausas boas.',
  'Respirar. Sentir. Brindar.',
  'Um gole. Um instante só seu.',
  'Chá de verdade.\nSabores naturais de frutas.',
  'Sem açúcar.',
  'Sem conservantes.',
  'Bora! Tem um Feel Good\nEsperando por você.',
  null,
];

function PhraseItem({ text, scrollYProgress, index, total }) {
  const start = index / total;
  const mid = start + 0.5 / total;
  const end = (index + 1) / total;

  const isFirst = index === 0;

  const opacity = useTransform(
    scrollYProgress,
    isFirst
      ? [0, mid, end - 0.06, end]
      : [start, start + 0.06, mid, end - 0.06, end],
    isFirst
      ? [1, 1, 1, 0]
      : [0, 1, 1, 1, 0]
  );
  const y = useTransform(
    scrollYProgress,
    isFirst
      ? [0, end - 0.06, end]
      : [start, start + 0.06, end - 0.06, end],
    isFirst
      ? [0, 0, -40]
      : [40, 0, 0, -40]
  );

  if (text === null) {
    return (
      <motion.div
        style={{ opacity, y }}
        className="absolute inset-0 flex items-center justify-center"
      >
        <img src={LOGO_URL} alt="Feel Good" className="w-48 md:w-72 drop-shadow-2xl" />
      </motion.div>
    );
  }

  return (
    <motion.div
      style={{ opacity, y }}
      className="absolute inset-0 flex items-center justify-center"
    >
      <p className="text-white text-2xl sm:text-4xl md:text-6xl font-playfair font-bold text-center px-8 md:px-24 leading-tight drop-shadow-lg whitespace-pre-line">
        {text}
      </p>
    </motion.div>
  );
}

export default function HeroSection({ get }) {
  const containerRef = useRef(null);
  const [hideOverlay, setHideOverlay] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setHideOverlay(true), 6000);
    return () => clearTimeout(timer);
  }, []);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const videoY = useTransform(scrollYProgress, [0, 1], ['0%', '0%']);
  const subOpacity = useTransform(scrollYProgress, [0, 0.08], [1, 0]);
  const chevronOpacity = useTransform(scrollYProgress, [0, 0.05], [1, 0]);

  return (
    <div ref={containerRef} style={{ height: '500vh' }}>
      <section
        className="sticky top-0 flex items-center justify-center overflow-hidden"
        style={{ height: '100vh', marginTop: 0 }}
        aria-label="Banner principal"
      >
        <motion.div
          className="absolute inset-0 w-full h-full"
          style={{ scale: 1.0 }}
          aria-hidden="true"
        >
          {/* Desktop video */}
          <iframe
            className="hidden md:block"
            src="https://www.youtube.com/embed/xgKFEhcks8E?autoplay=1&mute=1&loop=1&playlist=xgKFEhcks8E&controls=0&showinfo=0&rel=0&modestbranding=1&playsinline=1&enablejsapi=0&disablekb=1&iv_load_policy=3&fs=0"
            style={{
              border: 'none',
              pointerEvents: 'none',
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: 'max(100%, calc(100vh * 16 / 9))',
              height: 'max(100%, calc(100vw * 9 / 16))',
              minWidth: '100%',
              minHeight: '100%',
            }}
            allow="autoplay; encrypted-media; fullscreen"
            allowFullScreen
            title="Hero background video desktop"
          />
          {/* Mobile video */}
          <iframe
            className="block md:hidden"
            src="https://www.youtube.com/embed/LoHnn-H79Uw?autoplay=1&mute=1&loop=1&playlist=LoHnn-H79Uw&controls=0&showinfo=0&rel=0&modestbranding=1&playsinline=1&enablejsapi=0&disablekb=1&iv_load_policy=3&fs=0&vq=hd1080"
            style={{
              border: 'none',
              pointerEvents: 'none',
              position: 'absolute',
              top: '50%',
              left: '50%',
              transform: 'translate(-50%, -50%)',
              width: 'max(100vh * 9 / 16, 100%)',
              height: 'max(100%, calc(100vw * 16 / 9))',
              minWidth: '100%',
              minHeight: '100%',
            }}
            allow="autoplay; encrypted-media; fullscreen"
            allowFullScreen
            title="Hero background video mobile"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-white" />
          {/* Thumbnail cover to hide YouTube controls on mobile — fades out after video starts */}
          <div
            className="block md:hidden absolute inset-0 bg-black transition-opacity duration-1000"
            style={{
              opacity: hideOverlay ? 0 : 1,
              pointerEvents: 'none',
              zIndex: 9999,
              backgroundImage: 'url(https://img.youtube.com/vi/LoHnn-H79Uw/maxresdefault.jpg)',
              backgroundSize: 'cover',
              backgroundPosition: 'center',
            }}
          />
        </motion.div>

        <div className="relative z-10 w-full h-screen flex items-center justify-center" style={{ pointerEvents: 'none' }}>
          {PHRASES.map((phrase, i) => (
            <PhraseItem
              key={i}
              text={phrase}
              scrollYProgress={scrollYProgress}
              index={i}
              total={PHRASES.length}
            />
          ))}
        </div>



        <motion.div
          style={{ opacity: chevronOpacity }}
          className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
          aria-hidden="true"
        >
          <motion.div animate={{ y: [0, 8, 0] }} transition={{ repeat: Infinity, duration: 2 }}>
            <ChevronDown className="w-8 h-8 text-white/70" />
          </motion.div>
        </motion.div>
      </section>
    </div>
  );
}