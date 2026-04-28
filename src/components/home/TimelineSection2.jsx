import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const ITEMS = [
  {
    year: '2007',
    icon: '🚀',
    title: 'O COMEÇO DE TUDO.',
    text: 'O primeiro chá verde gelado chega às prateleiras. Uma novidade para o mercado. Um novo jeito de se refrescar.',
  },
  {
    year: '2012-2014',
    icon: '🫖',
    title: 'A LEVEZA GANHA NOVOS SABORES.',
    text: 'O portfólio cresce. Novas combinações, novos tipos de chá. Mais opções para quem quer variar sem abrir mão do que importa.',
  },
  {
    year: '2017-2018',
    icon: '🌸',
    title: 'INOVAR TAMBÉM FAZ PARTE DO CAMINHO.',
    text: 'Frutas diferentes, combinações inesperadas. A leveza continua, o sabor evolui.',
  },
  {
    year: '2022',
    icon: '🧴',
    title: 'MAIS LEVE ATÉ NA ROTINA.',
    text: 'Novas embalagens e novos formatos pensados para acompanhar o dia de quem está sempre em movimento.',
  },
  {
    year: '2023',
    icon: '🍈',
    title: 'DE LONGE, MAS COM TUDO A VER.',
    text: 'O yuzu chega ao portfólio. Um sabor que atravessa o mundo, mantendo a mesma proposta de sempre: surpreender sem exagerar.',
  },
  {
    year: '2026',
    icon: '♾️',
    title: 'A GENTE CONTINUA.',
    text: 'Porque manter a leveza não é ponto de chegada. É uma escolha constante.',
  },
];

// Wave SVG - reusable, clips to show current item centered
function WaveLine() {
  return (
    <svg
      viewBox="0 0 1200 80"
      preserveAspectRatio="none"
      className="w-full"
      style={{ height: '60px' }}
    >
      <path
        d="M-100,50 C100,10 200,70 400,40 C600,10 700,70 900,40 C1100,10 1150,60 1300,40"
        stroke="#C8E6A0"
        strokeWidth="4"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  );
}

export default function TimelineSection2() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent(i => Math.max(0, i - 1));
  const next = () => setCurrent(i => Math.min(ITEMS.length - 1, i + 1));

  const item = ITEMS[current];

  return (
    <section className="w-full bg-white py-0 pb-12 overflow-hidden" aria-label="Nossa história">

      {/* Wave + Leaf + Icon layout */}
      <div className="relative w-full" style={{ minHeight: '220px' }}>

        {/* Wave line */}
        <div className="absolute left-0 right-0" style={{ top: '80px' }}>
          <WaveLine />
        </div>

        {/* Centered leaf + icon */}
        <div className="relative z-10 flex flex-col items-center" style={{ paddingTop: '10px' }}>

          {/* Leaf with year */}
          <div className="relative flex items-center justify-center" style={{ width: '120px', height: '130px' }}>
            <svg viewBox="0 0 120 130" width="120" height="130">
              {/* Leaf shape */}
              <path
                d="M60 4 C60 4, 112 35, 112 75 C112 105, 88 126, 60 126 C32 126, 8 105, 8 75 C8 35, 60 4, 60 4 Z"
                fill="#1B5E3B"
              />
              {/* Subtle vein line */}
              <line x1="60" y1="20" x2="60" y2="110" stroke="#2D8B5E" strokeWidth="1.5" opacity="0.4" />
              <line x1="60" y1="50" x2="40" y2="70" stroke="#2D8B5E" strokeWidth="1" opacity="0.3" />
              <line x1="60" y1="65" x2="82" y2="82" stroke="#2D8B5E" strokeWidth="1" opacity="0.3" />
            </svg>
            <span
              className="absolute inset-0 flex items-center justify-center text-white font-bold"
              style={{ fontSize: item.year.length > 4 ? '16px' : '22px', letterSpacing: '0.5px' }}
            >
              {item.year}
            </span>
          </div>

          {/* Stem line from leaf to circle */}
          <div style={{ width: '2px', height: '24px', background: '#C8E6A0' }} />

          {/* Icon circle */}
          <div
            className="flex items-center justify-center rounded-full border-4 border-[#1B5E3B] bg-[#1B5E3B] text-white"
            style={{ width: '48px', height: '48px', fontSize: '20px' }}
          >
            {item.icon}
          </div>
        </div>

        {/* Nav arrows */}
        <button
          onClick={prev}
          disabled={current === 0}
          className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center text-[#1B5E3B] hover:bg-gray-50 disabled:opacity-20 transition text-2xl font-light"
          aria-label="Anterior"
        >
          ‹
        </button>
        <button
          onClick={next}
          disabled={current === ITEMS.length - 1}
          className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center text-[#1B5E3B] hover:bg-gray-50 disabled:opacity-20 transition text-2xl font-light"
          aria-label="Próximo"
        >
          ›
        </button>
      </div>

      {/* Text content */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
          className="text-center px-6 mt-2"
        >
          {item.title && (
            <p className="text-[#1B5E3B] font-bold text-sm md:text-base mb-1">{item.title}</p>
          )}
          {item.text && (
            <p className="text-gray-500 text-sm md:text-base leading-relaxed max-w-sm mx-auto">
              {item.text}
            </p>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Dots */}
      <div className="flex justify-center gap-2 mt-6">
        {ITEMS.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-2.5 h-2.5 rounded-full transition-colors ${i === current ? 'bg-[#1B5E3B]' : 'bg-gray-300'}`}
            aria-label={`Ir para ${ITEMS[i].year}`}
          />
        ))}
      </div>
    </section>
  );
}