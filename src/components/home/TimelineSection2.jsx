import React, { useState, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const ICONS = {
  rocket: (
    <svg viewBox="0 0 24 24" fill="none" stroke="#1B5E3B" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="22" height="22">
      <path d="M12 2C12 2 7 6 7 13l5 3 5-3c0-7-5-11-5-11z"/>
      <path d="M7 13c-2 1-3 3-3 5h4"/>
      <path d="M17 13c2 1 3 3 3 5h-4"/>
      <circle cx="12" cy="13" r="1.5"/>
    </svg>
  ),
  teapot: (
    <svg viewBox="0 0 24 24" fill="none" stroke="#1B5E3B" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="22" height="22">
      <path d="M6 10h1a5 5 0 0 0 10 0h1a2 2 0 0 0 0-4h-1a6 6 0 0 0-11 0H5a2 2 0 0 0-1 3.7"/>
      <path d="M6 10v6a2 2 0 0 0 2 2h8a2 2 0 0 0 2-2v-6"/>
      <path d="M10 4v-1"/>
      <path d="M14 4v-1"/>
    </svg>
  ),
  flower: (
    <svg viewBox="0 0 24 24" fill="none" stroke="#1B5E3B" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="22" height="22">
      <circle cx="12" cy="12" r="2"/>
      <path d="M12 2a3 3 0 0 1 3 3 3 3 0 0 1-3 3 3 3 0 0 1-3-3 3 3 0 0 1 3-3z"/>
      <path d="M12 16a3 3 0 0 1 3 3 3 3 0 0 1-3 3 3 3 0 0 1-3-3 3 3 0 0 1 3-3z"/>
      <path d="M2 12a3 3 0 0 1 3-3 3 3 0 0 1 3 3 3 3 0 0 1-3 3 3 3 0 0 1-3-3z"/>
      <path d="M16 12a3 3 0 0 1 3-3 3 3 0 0 1 3 3 3 3 0 0 1-3 3 3 3 0 0 1-3-3z"/>
    </svg>
  ),
  bottle: (
    <svg viewBox="0 0 24 24" fill="none" stroke="#1B5E3B" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="22" height="22">
      <path d="M9 2h6"/>
      <path d="M10 2v3l-3 3v11a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2V8l-3-3V2"/>
      <path d="M7 14h10"/>
    </svg>
  ),
  fruit: (
    <svg viewBox="0 0 24 24" fill="none" stroke="#1B5E3B" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="22" height="22">
      <circle cx="12" cy="14" r="7"/>
      <path d="M12 7 C12 7 14 4 17 3"/>
      <path d="M9 10 C9 10 8 8 9 6"/>
    </svg>
  ),
  infinity: (
    <svg viewBox="0 0 24 24" fill="none" stroke="#1B5E3B" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" width="22" height="22">
      <path d="M12 12c-2-2.5-4-4-6-4a4 4 0 0 0 0 8c2 0 4-1.5 6-4z"/>
      <path d="M12 12c2 2.5 4 4 6 4a4 4 0 0 0 0-8c-2 0-4 1.5-6 4z"/>
    </svg>
  ),
};

const ITEMS = [
  {
    year: '2007',
    icon: ICONS.rocket,
    title: 'O COMEÇO DE TUDO.',
    text: 'O primeiro chá verde gelado chega às prateleiras. Uma novidade para o mercado. Um novo jeito de se refrescar.',
  },
  {
    year: '2012-2014',
    icon: ICONS.teapot,
    title: 'A LEVEZA GANHA NOVOS SABORES.',
    text: 'O portfólio cresce. Novas combinações, novos tipos de chá. Mais opções para quem quer variar sem abrir mão do que importa.',
  },
  {
    year: '2017-2018',
    icon: ICONS.flower,
    title: 'INOVAR TAMBÉM FAZ PARTE DO CAMINHO.',
    text: 'Frutas diferentes, combinações inesperadas. A leveza continua, o sabor evolui.',
  },
  {
    year: '2022',
    icon: ICONS.bottle,
    title: 'MAIS LEVE ATÉ NA ROTINA.',
    text: 'Novas embalagens e novos formatos pensados para acompanhar o dia de quem está sempre em movimento.',
  },
  {
    year: '2023',
    icon: ICONS.fruit,
    title: 'DE LONGE, MAS COM TUDO A VER.',
    text: 'O yuzu chega ao portfólio. Um sabor que atravessa o mundo, mantendo a mesma proposta de sempre: surpreender sem exagerar.',
  },
  {
    year: '2026',
    icon: ICONS.infinity,
    title: 'A GENTE CONTINUA.',
    text: 'Porque manter a leveza não é ponto de chegada. É uma escolha constante.',
  },
];

export default function TimelineSection2() {
  const [current, setCurrent] = useState(0);
  const dragStartX = useRef(null);

  const prev = () => setCurrent(i => Math.max(0, i - 1));
  const next = () => setCurrent(i => Math.min(ITEMS.length - 1, i + 1));

  const handleMouseDown = (e) => { dragStartX.current = e.clientX; };
  const handleMouseUp = (e) => {
    if (dragStartX.current === null) return;
    const diff = dragStartX.current - e.clientX;
    if (diff > 50) next();
    else if (diff < -50) prev();
    dragStartX.current = null;
  };

  const item = ITEMS[current];
  const isLongYear = item.year.length > 4;

  return (
    <section
      className="w-full bg-white overflow-hidden select-none"
      aria-label="Nossa história"
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      style={{ cursor: 'grab' }}
    >

      {/* Wave + Leaf area */}
      <div className="relative w-full" style={{ height: '220px' }}>

        {/* Wave — imagem oficial centralizada no meio da folha */}
        <img
          src="https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/59b495e89_LINHA_DO_TEMPO_INTEIRApdf.png"
          alt=""
          className="absolute left-0 w-full"
          style={{ top: '60px', height: '80px', objectFit: 'fill', zIndex: 0, pointerEvents: 'none' }}
        />

        {/* Leaf + stem + icon — centered, above wave */}
        <div className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center" style={{ top: '10px', zIndex: 10 }}>

          {/* Leaf — imagem oficial da folha Feel Good */}
          <div className="relative flex items-center justify-center" style={{ width: '140px', height: '100px' }}>
            <img
              src="https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/f8cc26f42_folha.png"
              alt=""
              style={{ width: '140px', height: '100px', objectFit: 'contain' }}
            />
            <span
              className="absolute inset-0 flex items-center justify-center text-white font-bold"
              style={{
                fontSize: isLongYear ? '14px' : '22px',
                letterSpacing: '0px',
              }}
            >
              {item.year}
            </span>
          </div>

          {/* Stem */}
          <div style={{ width: '2px', height: '20px', background: '#1B5E3B', opacity: 0.5 }} />

          {/* Icon circle */}
          <div
            className="flex items-center justify-center rounded-full border-2 border-[#1B5E3B] bg-[#1B5E3B]"
            style={{ width: '44px', height: '44px' }}
          >
            <div style={{ filter: 'brightness(0) invert(1)' }}>
              {item.icon}
            </div>
          </div>
        </div>

        {/* Nav arrows */}
        <button
          onClick={prev}
          disabled={current === 0}
          className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center text-[#1B5E3B] hover:bg-gray-50 disabled:opacity-20 transition text-2xl"
          aria-label="Anterior"
          style={{ zIndex: 20 }}
        >
          ‹
        </button>
        <button
          onClick={next}
          disabled={current === ITEMS.length - 1}
          className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white shadow-md flex items-center justify-center text-[#1B5E3B] hover:bg-gray-50 disabled:opacity-20 transition text-2xl"
          aria-label="Próximo"
          style={{ zIndex: 20 }}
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
          className="text-center px-6 mt-2 pb-8"
        >
          {item.title && (
            <p className="text-[#1B5E3B] font-bold text-sm md:text-base mb-2">{item.title}</p>
          )}
          {item.text && (
            <p className="text-gray-500 text-sm leading-relaxed max-w-xs mx-auto">
              {item.text}
            </p>
          )}
        </motion.div>
      </AnimatePresence>

      {/* Dots */}
      <div className="flex justify-center gap-2 pb-8">
        {ITEMS.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-2.5 h-2.5 rounded-full transition-colors ${i === current ? 'bg-[#1B5E3B]' : 'border border-[#1B5E3B] bg-transparent'}`}
            aria-label={`Ir para ${ITEMS[i].year}`}
          />
        ))}
      </div>
    </section>
  );
}