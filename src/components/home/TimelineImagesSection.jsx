import React, { useRef, useState, useEffect } from 'react';
import { motion, useScroll, useTransform, AnimatePresence } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const SLIDES = [
  {
    image: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/7f6fbff8f_1.png',
    year: '2007',
    titleKey: 'timeline_img_2007_title',
    textKey: 'timeline_img_2007_text',
    defaultTitle: 'O COMEÇO DE TUDO.',
    defaultText: 'O primeiro chá verde gelado chega às prateleiras. Uma novidade para o mercado. Um novo jeito de se refrescar.',
  },
  {
    image: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/822006da5_2.png',
    year: '2012–2014',
    titleKey: 'timeline_img_2012_title',
    textKey: 'timeline_img_2012_text',
    defaultTitle: 'A LEVEZA GANHA NOVOS SABORES.',
    defaultText: 'O portfólio cresce. Novas combinações, novos tipos de chá. Mais opções para quem quer variar sem abrir mão do que importa.',
  },
  {
    image: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/5ab67782d_3.png',
    year: '2017–2018',
    titleKey: 'timeline_img_2017_title',
    textKey: 'timeline_img_2017_text',
    defaultTitle: 'INOVAR TAMBÉM FAZ PARTE DO CAMINHO.',
    defaultText: 'Frutas diferentes, combinações inesperadas. A leveza continua, o sabor evolui.',
  },
  {
    image: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/05b1e5447_4.png',
    year: '2022',
    titleKey: 'timeline_img_2022_title',
    textKey: 'timeline_img_2022_text',
    defaultTitle: 'MAIS LEVE ATÉ NA ROTINA.',
    defaultText: 'Novas embalagens e novos formatos pensados para acompanhar o dia de quem está sempre em movimento.',
  },
  {
    image: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/430c0763c_5.png',
    year: '2023',
    titleKey: 'timeline_img_2023_title',
    textKey: 'timeline_img_2023_text',
    defaultTitle: 'DE LONGE, MAS COM TUDO A VER.',
    defaultText: 'O yuzu chega ao portfólio. Um sabor que atravessa o mundo, mantendo a mesma proposta de sempre: surpreender sem exagerar.',
  },
  {
    image: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/2d6b35978_6.png',
    year: '2026',
    titleKey: 'timeline_img_2026_title',
    textKey: 'timeline_img_2026_text',
    defaultTitle: 'A GENTE CONTINUA.',
    defaultText: 'Porque manter a leveza não é ponto de chegada. É uma escolha constante.',
  },
];

// ── Desktop: slide com efeito deslizar ──────────────────────────────────────

function DesktopTimeline({ get }) {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const total = SLIDES.length;

  const touchStartX = useRef(null);
  const timerRef = useRef(null);

  const go = (newIndex, dir) => {
    setDirection(dir);
    setCurrent(newIndex);
  };

  const prev = () => { go((current - 1 + total) % total, -1); resetTimer(); };
  const next = () => { go((current + 1) % total, 1); resetTimer(); };

  const resetTimer = () => {
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setCurrent(c => (c + 1) % total);
      setDirection(1);
    }, 10000);
  };

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setCurrent(c => (c + 1) % total);
      setDirection(1);
    }, 10000);
    return () => clearInterval(timerRef.current);
  }, []);

  const handleTouchStart = (e) => { touchStartX.current = e.touches[0].clientX; };
  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (diff > 40) next();
    else if (diff < -40) prev();
    touchStartX.current = null;
  };

  const variants = {
    enter: (dir) => ({ x: dir > 0 ? '100%' : '-100%', opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir) => ({ x: dir > 0 ? '-100%' : '100%', opacity: 0 }),
  };

  const slide = SLIDES[current];

  return (
    <section
      className="bg-white w-full py-12 overflow-hidden"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      <div className="relative w-full overflow-hidden">
        <AnimatePresence initial={false} custom={direction} mode="popLayout">
          <motion.div
            key={current}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ type: 'tween', ease: 'easeInOut', duration: 0.5 }}
            className="flex flex-col items-center w-full"
          >
            <img
              src={slide.image}
              alt={slide.year}
              className="w-full object-contain max-h-[80vh]"
            />
            <div className="text-center px-8 mt-4 max-w-2xl mx-auto">
              <p className="text-[#1B5E3B] font-bold text-lg mb-2">{get(slide.titleKey, slide.defaultTitle)}</p>
              <p className="text-black text-base leading-relaxed" style={{ textWrap: 'balance' }}>{get(slide.textKey, slide.defaultText)}</p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Dots */}
      <div className="flex justify-center gap-2 mt-6">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => go(i, i > current ? 1 : -1)}
            className="w-2.5 h-2.5 rounded-full border border-[#1B5E3B] transition-all"
            style={{ backgroundColor: i === current ? '#1B5E3B' : '#9fc98a' }}
          />
        ))}
      </div>

      {/* Arrows */}
      <div className="flex justify-center gap-8 mt-4">
        <button onClick={prev} className="text-[#1B5E3B] hover:opacity-70">
          <ChevronLeft className="w-7 h-7" />
        </button>
        <button onClick={next} className="text-[#1B5E3B] hover:opacity-70">
          <ChevronRight className="w-7 h-7" />
        </button>
      </div>
    </section>
  );
}

// ── Mobile: slide com efeito deslizar ───────────────────────────────────────

function MobileSlider({ get }) {
  const [current, setCurrent] = useState(0);
  const [direction, setDirection] = useState(1);
  const total = SLIDES.length;

  const touchStartX = useRef(null);
  const timerRef = useRef(null);

  const go = (newIndex, dir) => {
    setDirection(dir);
    setCurrent(newIndex);
  };

  const prev = () => { go((current - 1 + total) % total, -1); resetTimer(); };
  const next = () => { go((current + 1) % total, 1); resetTimer(); };

  const resetTimer = () => {
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setCurrent(c => (c + 1) % total);
      setDirection(1);
    }, 10000);
  };

  useEffect(() => {
    timerRef.current = setInterval(() => {
      setCurrent(c => (c + 1) % total);
      setDirection(1);
    }, 10000);
    return () => clearInterval(timerRef.current);
  }, []);

  const handleTouchStart = (e) => { touchStartX.current = e.touches[0].clientX; };
  const handleTouchEnd = (e) => {
    if (touchStartX.current === null) return;
    const diff = touchStartX.current - e.changedTouches[0].clientX;
    if (diff > 40) next();
    else if (diff < -40) prev();
    touchStartX.current = null;
  };

  const variants = {
    enter: (dir) => ({ x: dir > 0 ? '100%' : '-100%', opacity: 0 }),
    center: { x: 0, opacity: 1 },
    exit: (dir) => ({ x: dir > 0 ? '-100%' : '100%', opacity: 0 }),
  };

  const slide = SLIDES[current];

  return (
    <section
      className="bg-white w-full pt-4 pb-6 overflow-hidden"
      onTouchStart={handleTouchStart}
      onTouchEnd={handleTouchEnd}
    >
      {/* Área do slide com overflow hidden */}
      <div className="relative w-full overflow-hidden">
        <AnimatePresence initial={false} custom={direction} mode="popLayout">
          <motion.div
            key={current}
            custom={direction}
            variants={variants}
            initial="enter"
            animate="center"
            exit="exit"
            transition={{ type: 'tween', ease: 'easeInOut', duration: 0.4 }}
            className="flex flex-col items-center w-full"
          >
            {/* Imagem */}
            <div className="w-full overflow-hidden">
              <img
                src={slide.image}
                alt={slide.year}
                className="object-contain"
                style={{ width: '130%', marginLeft: '-15%', height: '100vw', maxHeight: '600px' }}
              />
            </div>

            {/* Texto */}
            <div className="text-center px-4 -mt-2">
              <p className="text-[#1B5E3B] font-bold text-sm mb-1">{get(slide.titleKey, slide.defaultTitle)}</p>
              <p className="text-black text-sm leading-relaxed">{get(slide.textKey, slide.defaultText)}</p>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Dots */}
      <div className="flex justify-center gap-2 mt-3">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => go(i, i > current ? 1 : -1)}
            className="w-2.5 h-2.5 rounded-full border border-[#1B5E3B] transition-all"
            style={{ backgroundColor: i === current ? '#1B5E3B' : '#9fc98a' }}
          />
        ))}
      </div>

      {/* Arrows */}
      <div className="flex justify-center gap-6 mt-3">
        <button onClick={prev} className="text-[#1B5E3B] hover:opacity-70">
          <ChevronLeft className="w-6 h-6" />
        </button>
        <button onClick={next} className="text-[#1B5E3B] hover:opacity-70">
          <ChevronRight className="w-6 h-6" />
        </button>
      </div>
    </section>
  );
}

// ── Main export ─────────────────────────────────────────────────────────────

export default function TimelineImagesSection() {
  const { data: siteContents = [] } = useQuery({
    queryKey: ['site-content-timeline-img'],
    queryFn: () => base44.entities.SiteContent.list(),
  });

  const get = (key, fallback) => {
    const found = siteContents.find(c => c.section_key === key);
    return found?.value || fallback;
  };

  return (
    <>
      {/* Desktop */}
      <div className="hidden md:block">
        <DesktopTimeline get={get} />
      </div>
      {/* Mobile */}
      <div className="block md:hidden">
        <MobileSlider get={get} />
      </div>
    </>
  );
}