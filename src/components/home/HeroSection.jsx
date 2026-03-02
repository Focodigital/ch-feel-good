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
        <div className="absolute inset-0 bg-gradient-to-b from-black/20 via-transparent to-white" />
      </div>

      {/* Floating Ingredients */}
      {INGREDIENTS.map((item, i) => (
        <FloatingIngredient key={i} item={item} mouseX={mouseX} mouseY={mouseY} />
      ))}

      {/* Centered content */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5, duration: 0.8 }}
        className="relative z-10 flex flex-col items-center mt-32"
      >
        <p className="text-white/90 text-lg md:text-xl font-light tracking-widest uppercase">
          Uma onda de refresco
        </p>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 z-10"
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