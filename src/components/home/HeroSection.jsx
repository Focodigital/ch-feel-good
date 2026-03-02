import React, { useRef } from 'react';
import { motion, useMotionValue, useSpring, useTransform } from 'framer-motion';
import { ChevronDown } from 'lucide-react';

const INGREDIENTS = [
  {
    src: 'https://images.unsplash.com/photo-1547514701-42782101795e?w=320&h=320&fit=crop&auto=format',
    alt: 'laranja',
    size: 180,
    pos: { top: '14%', left: '6%' },
    rotate: -12,
    depth: 25,
    delay: 0,
  },
  {
    src: 'https://images.unsplash.com/photo-1615485500704-8e990f9900f7?w=280&h=280&fit=crop&auto=format',
    alt: 'gengibre',
    size: 120,
    pos: { top: '62%', left: '3%' },
    rotate: 10,
    depth: 40,
    delay: 0.6,
  },
  {
    src: 'https://images.unsplash.com/photo-1628258334105-2a0b3d6efee1?w=280&h=280&fit=crop&auto=format',
    alt: 'hortelã',
    size: 145,
    pos: { top: '18%', right: '5%' },
    rotate: 15,
    depth: 30,
    delay: 0.3,
  },
  {
    src: 'https://images.unsplash.com/photo-1587840171670-8b850147754e?w=280&h=280&fit=crop&auto=format',
    alt: 'limão',
    size: 105,
    pos: { bottom: '26%', right: '6%' },
    rotate: -8,
    depth: 20,
    delay: 0.9,
  },
  {
    src: 'https://images.unsplash.com/photo-1556742393-d75f468bfcb0?w=280&h=280&fit=crop&auto=format',
    alt: 'chá',
    size: 95,
    pos: { bottom: '30%', left: '10%' },
    rotate: 6,
    depth: 50,
    delay: 1.2,
  },
];

function FloatingIngredient({ item, mouseX, mouseY }) {
  const springConfig = { stiffness: 50, damping: 18 };
  const x = useSpring(useTransform(mouseX, v => v * (item.depth / 1000)), springConfig);
  const y = useSpring(useTransform(mouseY, v => v * (item.depth / 1000)), springConfig);

  return (
    <motion.div
      className="absolute hidden lg:block z-10 pointer-events-none"
      style={{ ...item.pos, x, y }}
      initial={{ opacity: 0, scale: 0.4, rotate: item.rotate - 20 }}
      animate={{ opacity: 1, scale: 1, rotate: item.rotate }}
      transition={{ delay: item.delay + 0.5, duration: 1, type: 'spring', stiffness: 80 }}
    >
      <motion.div
        animate={{ y: [0, -16, 0] }}
        transition={{
          duration: 3.5 + item.delay,
          repeat: Infinity,
          ease: 'easeInOut',
          delay: item.delay,
        }}
      >
        <img
          src={item.src}
          alt={item.alt}
          style={{ width: item.size, height: item.size, objectFit: 'cover', borderRadius: '50%' }}
          className="drop-shadow-[0_20px_40px_rgba(0,0,0,0.35)]"
        />
      </motion.div>
    </motion.div>
  );
}

function AnimatedWaves({ logoUrl }) {
  return (
    <div className="absolute inset-0 flex flex-col items-center justify-center z-20 pointer-events-none">
      <style>{`
        @keyframes wave-move-1 {
          0% { transform: translateX(0) scaleY(1); }
          50% { transform: translateX(-5%) scaleY(1.08); }
          100% { transform: translateX(0) scaleY(1); }
        }
        @keyframes wave-move-2 {
          0% { transform: translateX(0) scaleY(1); }
          50% { transform: translateX(4%) scaleY(0.95); }
          100% { transform: translateX(0) scaleY(1); }
        }
        @keyframes wave-move-3 {
          0% { transform: translateX(0) scaleY(1); }
          50% { transform: translateX(-3%) scaleY(1.05); }
          100% { transform: translateX(0) scaleY(1); }
        }
        .wave-1 { animation: wave-move-1 6s ease-in-out infinite; }
        .wave-2 { animation: wave-move-2 8s ease-in-out infinite; }
        .wave-3 { animation: wave-move-3 10s ease-in-out infinite; }
      `}</style>

      {/* Waves SVG stacked */}
      <div className="absolute inset-0 w-full h-full">
        {/* Wave 3 — deepest, darkest */}
        <svg
          className="wave-3 absolute bottom-0 left-0 w-full"
          viewBox="0 0 1440 500"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0,200 C200,320 400,80 600,220 C800,360 1000,120 1200,240 C1350,320 1440,200 1440,200 L1440,500 L0,500 Z"
            fill="#0F3A24"
            fillOpacity="0.55"
          />
        </svg>

        {/* Wave 2 — mid */}
        <svg
          className="wave-2 absolute bottom-0 left-0 w-full"
          viewBox="0 0 1440 500"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0,250 C180,130 380,370 600,240 C820,110 1000,360 1200,220 C1340,130 1440,260 1440,260 L1440,500 L0,500 Z"
            fill="#1B5E3B"
            fillOpacity="0.60"
          />
        </svg>

        {/* Wave 1 — top / lightest */}
        <svg
          className="wave-1 absolute bottom-0 left-0 w-full"
          viewBox="0 0 1440 500"
          preserveAspectRatio="none"
          xmlns="http://www.w3.org/2000/svg"
        >
          <path
            d="M0,300 C240,180 420,420 660,280 C900,140 1100,380 1300,260 C1400,200 1440,300 1440,300 L1440,500 L0,500 Z"
            fill="#2D8B5E"
            fillOpacity="0.50"
          />
        </svg>
      </div>

      {/* Logo + Tagline centered on the wave area */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.8, duration: 1 }}
        className="absolute bottom-[12%] left-1/2 -translate-x-1/2 flex flex-col items-center gap-4 z-30"
      >
        {logoUrl && (
          <img
            src={logoUrl}
            alt="Feel Good"
            className="h-16 md:h-20 drop-shadow-[0_4px_24px_rgba(0,0,0,0.4)]"
          />
        )}
        <motion.p
          initial={{ opacity: 0, letterSpacing: '0.15em' }}
          animate={{ opacity: 1, letterSpacing: '0.3em' }}
          transition={{ delay: 1.2, duration: 1 }}
          className="text-white text-base md:text-xl font-light tracking-[0.3em] uppercase drop-shadow-lg"
        >
          Uma Onda de Refresco
        </motion.p>
      </motion.div>
    </div>
  );
}

export default function HeroSection({ get }) {
  const sectionRef = useRef(null);
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  const handleMouseMove = (e) => {
    const rect = sectionRef.current?.getBoundingClientRect();
    if (!rect) return;
    mouseX.set(e.clientX - rect.left - rect.width / 2);
    mouseY.set(e.clientY - rect.top - rect.height / 2);
  };

  const logoUrl = 'https://chafeelgood.com.br/wp-content/uploads/2025/01/Logo-Feel-Good.png';

  return (
    <section
      ref={sectionRef}
      onMouseMove={handleMouseMove}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
    >
      {/* Background Image */}
      <div className="absolute inset-0">
        <img
          src={get('hero_image')}
          alt="Feel Good"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-b from-black/10 via-transparent to-transparent" />
      </div>

      {/* Floating Ingredients */}
      {INGREDIENTS.map((item, i) => (
        <FloatingIngredient key={i} item={item} mouseX={mouseX} mouseY={mouseY} />
      ))}

      {/* Animated Waves with Logo */}
      <AnimatedWaves logoUrl={logoUrl} />

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-4 left-1/2 -translate-x-1/2 z-40"
      >
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 2 }}
        >
          <ChevronDown className="w-8 h-8 text-white/70" />
        </motion.div>
      </motion.div>
    </section>
  );
}