import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const LOGO_URL = 'https://chafeelgood.com.br/wp-content/uploads/2025/01/Logo-Feel-Good.png';

// index 0 = logo, index 1-8 = frases
const PHRASES = [
  null, // logo
  'Viva o momento',
  'A vida é feita de pausas boas.',
  'Respirar. Sentir. Brindar.',
  'Um gole. Um instante só seu.',
  'Chá de verdade. Sabores naturais de frutas.',
  'Sem açúcar.',
  'Sem conservantes.',
  'Bora! Tem um Feel Good esperando por você.',
];

function PhraseItem({ text, scrollYProgress, index, total }) {
  const start = index / total;
  const mid = start + 0.5 / total;
  const end = (index + 1) / total;

  const opacity = useTransform(
    scrollYProgress,
    [start, start + 0.06, mid, end - 0.06, end],
    [0, 1, 1, 1, 0]
  );
  const y = useTransform(
    scrollYProgress,
    [start, start + 0.06, end - 0.06, end],
    [40, 0, 0, -40]
  );

  // Logo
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
    <motion.p
      style={{ opacity, y }}
      className="absolute inset-0 flex items-center justify-center text-white text-2xl sm:text-4xl md:text-6xl font-playfair font-bold text-center px-8 md:px-24 leading-tight drop-shadow-lg"
    >
      {text}
    </motion.p>
  );
}

export default function HeroSection({ get }) {
  const containerRef = useRef(null);

  // O container tem altura = 100vh (sticky) + 200vh de scroll space = 300vh total
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  const videoY = useTransform(scrollYProgress, [0, 1], ['0%', '20%']);
  const subOpacity = useTransform(scrollYProgress, [0, 0.08], [1, 0]);
  const chevronOpacity = useTransform(scrollYProgress, [0, 0.05], [1, 0]);

  return (
    // Container alto para criar o espaço de scroll
    <div ref={containerRef} style={{ height: '900vh' }}>
      {/* Seção sticky que permanece visível durante o scroll */}
      <section
        className="sticky top-0 min-h-screen flex items-center justify-center overflow-hidden"
        aria-label="Banner principal"
      >
        {/* Background Video YouTube com Parallax */}
        <motion.div
          className="absolute inset-0 w-full h-full"
          style={{ y: videoY, scale: 1.15 }}
          aria-hidden="true"
        >
          <iframe
            key="hero-video-Z5rkilyY8Ro"
            src="https://www.youtube.com/embed/Z5rkilyY8Ro?autoplay=1&mute=1&loop=1&playlist=Z5rkilyY8Ro&controls=0&showinfo=0&rel=0&modestbranding=1&playsinline=1&enablejsapi=0"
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
            title="Hero background video"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-black/40 via-black/20 to-white" />
        </motion.div>

        {/* Frases em parallax sincronizadas com scroll */}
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

        {/* Subtítulo original - some logo ao rolar */}
        <motion.div
          style={{ opacity: subOpacity }}
          className="absolute bottom-24 left-1/2 -translate-x-1/2 z-10 text-center"
        >
          <p className="text-white/80 text-sm md:text-base font-light tracking-widest uppercase">
            Uma onda de refresco
          </p>
        </motion.div>

        {/* Scroll indicator */}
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