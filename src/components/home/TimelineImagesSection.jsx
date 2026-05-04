import React, { useState, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const SLIDES = [
  {
    desktop: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/f1c586aba_LINHADOTEMPO-01.png',
    mobile: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/27a50ffca_LINHA_DO_TEMPO_MOBILE_01.png',
    year: '2007'
  },
  {
    desktop: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/8894f61c7_LINHADOTEMPO-02.png',
    mobile: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/fc23c23c7_LINHA_DO_TEMPO_MOBILE_02.png',
    year: '2012-2014'
  },
  {
    desktop: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/dab44f3d0_LINHADOTEMPO-03.png',
    mobile: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/a3133576f_LINHA_DO_TEMPO_MOBILE_03.png',
    year: '2017-2018'
  },
  {
    desktop: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/da9374d57_LINHADOTEMPO-04.png',
    mobile: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/173ccaea6_LINHA_DO_TEMPO_MOBILE_04.png',
    year: '2022'
  },
  {
    desktop: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/8c59676e3_LINHADOTEMPO-05.png',
    mobile: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/8d2e54c7e_LINHA_DO_TEMPO_MOBILE_05.png',
    year: '2023'
  },
  {
    desktop: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/b490827ba_LINHADOTEMPO-06.png',
    mobile: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/534afb01f_LINHA_DO_TEMPO_MOBILE_06.png',
    year: '2026'
  },
];

const variants = {
  enter: { x: '100%', opacity: 0 },
  center: { x: 0, opacity: 1 },
  exit: { x: '-100%', opacity: 0 },
};

export default function TimelineImagesSection() {
  const [current, setCurrent] = useState(0);
  const timerRef = useRef(null);
  const touchStartX = useRef(null);
  const total = SLIDES.length;

  const next = () => setCurrent(c => (c + 1) % total);
  const prev = () => setCurrent(c => (c - 1 + total) % total);

  const resetTimer = () => {
    clearInterval(timerRef.current);
    timerRef.current = setInterval(next, 10000);
  };

  useEffect(() => {
    timerRef.current = setInterval(next, 10000);
    return () => clearInterval(timerRef.current);
  }, []);

  const handlePrev = () => { prev(); resetTimer(); };
  const handleNext = () => { next(); resetTimer(); };

  const handleTouchStart = (e) => { touchStartX.current = e.touches[0].clientX; };
  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (diff > 40) handleNext();
    else if (diff < -40) handlePrev();
    touchStartX.current = null;
  };

  return (
    <section
      className="bg-white w-full overflow-hidden py-6"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="relative w-full overflow-hidden">
        <AnimatePresence initial={false} mode="popLayout">
          <motion.div
            key={current}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ type: 'tween', ease: 'easeInOut', duration: 0.5 }}
            className="w-full"
          >
            {/* Mobile image */}
            <img
              src={SLIDES[current].mobile}
              alt={SLIDES[current].year}
              className="w-full h-auto block md:hidden"
            />
            {/* Desktop image */}
            <img
              src={SLIDES[current].desktop}
              alt={SLIDES[current].year}
              className="w-full h-auto hidden md:block"
            />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Dots */}
      <div className="flex justify-center gap-2 mt-4">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => { setCurrent(i); resetTimer(); }}
            className="w-2.5 h-2.5 rounded-full border border-[#1B5E3B] transition-all"
            style={{ backgroundColor: i === current ? '#1B5E3B' : '#9fc98a' }}
          />
        ))}
      </div>

      {/* Arrows */}
      <div className="flex justify-center gap-8 mt-3">
        <button onClick={handlePrev} className="text-[#1B5E3B] hover:opacity-70">
          <ChevronLeft className="w-7 h-7" />
        </button>
        <button onClick={handleNext} className="text-[#1B5E3B] hover:opacity-70">
          <ChevronRight className="w-7 h-7" />
        </button>
      </div>
    </section>
  );
}