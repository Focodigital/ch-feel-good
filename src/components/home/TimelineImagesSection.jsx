import React, { useState, useEffect, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const SLIDES = [
  {
    desktop: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/f1c586aba_LINHADOTEMPO-01.png',
    mobile: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/427df4621_1.png',
    year: '2007',
    title: 'O COMEÇO DE TUDO.',
    text: 'O primeiro chá verde gelado chega às prateleiras. Uma novidade para o mercado. Um novo jeito de se refrescar.'
  },
  {
    desktop: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/8894f61c7_LINHADOTEMPO-02.png',
    mobile: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/6012ee242_2.png',
    year: '2012-2014',
    title: 'A LEVEZA GANHA NOVOS SABORES.',
    text: 'O portfólio cresce. Novas combinações, novos tipos de chá. Mais opções para quem quer variar sem abrir&nbsp;mão&nbsp;do&nbsp;que&nbsp;importa.'
  },
  {
    desktop: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/dab44f3d0_LINHADOTEMPO-03.png',
    mobile: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/1c1ecc3c9_3.png',
    year: '2017-2018',
    title: 'INOVAR TAMBÉM FAZ PARTE DO CAMINHO.',
    text: 'Frutas diferentes, combinações inesperadas. A leveza&nbsp;continua,&nbsp;o&nbsp;sabor&nbsp;evolui.'
  },
  {
    desktop: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/da9374d57_LINHADOTEMPO-04.png',
    mobile: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/1c412db25_4.png',
    year: '2022',
    title: 'MAIS LEVE ATÉ NA ROTINA.',
    text: 'Novas embalagens e novos formatos pensados para acompanhar o dia de quem está sempre em movimento.'
  },
  {
    desktop: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/8c59676e3_LINHADOTEMPO-05.png',
    mobile: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/4b15d8d7c_5.png',
    year: '2023',
    title: 'DE LONGE, MAS COM TUDO A VER.',
    text: 'O yuzu chega ao portfólio. Um sabor que atravessa o mundo, mantendo a mesma proposta de sempre: surpreender&nbsp;sem&nbsp;exagerar.'
  },
  {
    desktop: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/b490827ba_LINHADOTEMPO-06.png',
    mobile: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/c29ce0756_6.png',
    year: '2026',
    title: 'A GENTE CONTINUA.',
    text: 'Porque manter a leveza não é ponto de chegada. É&nbsp;uma&nbsp;escolha&nbsp;constante.'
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
      className="bg-white w-full overflow-hidden pt-6 pb-2"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="relative w-full overflow-hidden" style={{marginBottom: 0}}>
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
            {/* Mobile: image then text */}
            <img
              src={SLIDES[current].mobile}
              alt={SLIDES[current].year}
              className="w-full h-auto block md:hidden"
            />
            <div className="block md:hidden px-8 -mt-56 pb-0 text-center relative z-10">
              <p className="text-[#1B5E3B] font-spectral font-extrabold text-sm mb-1">{SLIDES[current].title}</p>
              <p className="text-black text-xs leading-relaxed" dangerouslySetInnerHTML={{ __html: SLIDES[current].text }} />
            </div>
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
      <div className="flex justify-center gap-2 mt-2 mb-[30%] md:mb-4">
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