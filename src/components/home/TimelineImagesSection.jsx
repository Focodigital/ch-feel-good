import React, { useState, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const SLIDES = [
  {
    image: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/2d4a459c1_LINHADOTEMPO-01.png',
    imageMobile: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/b8ea278b3_MOBILE_LINHADOTEMPO-01.png',
    year: '2007'
  },
  {
    image: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/730f96128_LINHADOTEMPO-02.png',
    imageMobile: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/b82d79547_MOBILE_LINHADOTEMPO-02.png',
    year: '2012-2014'
  },
  {
    image: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/c5d77119f_LINHADOTEMPO-03.png',
    imageMobile: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/0cdc513d3_MOBILE_LINHADOTEMPO-03.png',
    year: '2017-2018'
  },
  {
    image: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/9f7a4fb8c_LINHADOTEMPO-04.png',
    imageMobile: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/0fc4d2386_MOBILE_LINHADOTEMPO-04.png',
    year: '2022'
  },
  {
    image: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/08b9ecff8_LINHADOTEMPO-05.png',
    imageMobile: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/190597d6a_MOBILE_LINHADOTEMPO-05.png',
    year: '2023'
  },
  {
    image: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/ff6605c40_LINHADOTEMPO-06.png',
    imageMobile: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/eb88d6afa_MOBILE_LINHADOTEMPO-06.png',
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
            <picture>
              <source media="(max-width: 767px)" srcSet={SLIDES[current].imageMobile} />
              <img
                src={SLIDES[current].image}
                alt={SLIDES[current].year}
                className="w-full h-auto block"
              />
            </picture>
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