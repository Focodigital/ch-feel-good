import React, { useState, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const SLIDES = [
  {
    image: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/26e886d6a_1.png',
    year: '2007',
    text: '',
  },
  {
    image: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/0e4ada94e_2.png',
    year: '2012–2014',
    text: '',
  },
  {
    image: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/6b3f0d92d_3.png',
    year: '2017–2018',
    text: '',
  },
  {
    image: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/665b816a2_4.png',
    year: '2022',
    text: '',
  },
  {
    image: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/b24eeb254_5.png',
    year: '2023',
    text: '',
  },
  {
    image: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/e2516a492_6.png',
    year: '2026',
    text: '',
  },
];

export default function TimelineImagesSection() {
  const [current, setCurrent] = useState(0);
  const dragStartX = useRef(null);

  const handleMouseDown = (e) => { dragStartX.current = e.clientX; };
  const handleMouseUp = (e) => {
    if (dragStartX.current === null) return;
    const diff = dragStartX.current - e.clientX;
    if (diff > 50) setCurrent(i => Math.min(SLIDES.length - 1, i + 1));
    else if (diff < -50) setCurrent(i => Math.max(0, i - 1));
    dragStartX.current = null;
  };

  return (
    <section
      className="w-full bg-white pb-10 select-none"
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      style={{ cursor: 'grab' }}
    >
      {/* Image */}
      <div className="relative w-full overflow-hidden" style={{ minHeight: '260px' }}>
        <AnimatePresence mode="wait">
          <motion.img
            key={current}
            src={SLIDES[current].image}
            alt={SLIDES[current].year}
            initial={{ opacity: 0, x: 40 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -40 }}
            transition={{ duration: 0.4 }}
            className="w-full object-contain"
          />
        </AnimatePresence>
      </div>

      {/* Text below image */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current + '-text'}
          initial={{ opacity: 0, y: 8 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -8 }}
          transition={{ duration: 0.3 }}
          className="text-center px-8 mt-4 min-h-[40px]"
        >
          {SLIDES[current].text && (
            <p className="text-gray-500 text-sm leading-relaxed max-w-sm mx-auto">
              {SLIDES[current].text}
            </p>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Bullets */}
      <div className="flex justify-center gap-3 mt-4">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-2.5 h-2.5 rounded-full transition-colors ${
              i === current ? 'bg-[#1B5E3B]' : 'border border-[#1B5E3B] bg-transparent'
            }`}
            aria-label={`Ir para ${SLIDES[i].year}`}
          />
        ))}
      </div>
    </section>
  );
}