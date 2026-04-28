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

export default function TimelineSection2() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent(i => Math.max(0, i - 1));
  const next = () => setCurrent(i => Math.min(ITEMS.length - 1, i + 1));

  const item = ITEMS[current];
  const isLongYear = item.year.length > 4;

  return (
    <section className="w-full bg-white overflow-hidden" aria-label="Nossa história">

      {/* Wave + Leaf area */}
      <div className="relative w-full" style={{ height: '220px' }}>

        {/* Wave SVG — behind everything */}
        <svg
          viewBox="0 0 1200 120"
          preserveAspectRatio="none"
          className="absolute left-0 right-0 w-full"
          style={{ top: '80px', height: '80px', zIndex: 0 }}
        >
          <path
            d="M0,60 C150,20 250,100 400,60 C550,20 650,100 800,60 C950,20 1050,100 1200,60"
            stroke="#C8E6A0"
            strokeWidth="5"
            fill="none"
            strokeLinecap="round"
          />
        </svg>

        {/* Leaf + stem + icon — centered, above wave */}
        <div className="absolute left-1/2 -translate-x-1/2 flex flex-col items-center" style={{ top: '10px', zIndex: 10 }}>

          {/* Leaf — formato fiel ao logo Feel Good oficial */}
          <div className="relative flex items-center justify-center" style={{ width: '140px', height: '115px' }}>
            <svg viewBox="0 0 140 115" width="140" height="115">
              {/* Forma da folha do logo Feel Good: base larga arredondada, ponta no topo direito, lado esquerdo mais vertical */}
              <path
                d="M30 108 C10 108, 2 85, 5 62 C8 38, 22 18, 45 8 C62 1, 95 2, 118 18 C135 30, 140 55, 132 78 C124 100, 102 112, 75 112 C55 112, 38 108, 30 108 Z"
                fill="#1B5E3B"
              />
            </svg>
            <span
              className="absolute inset-0 flex items-center justify-center text-white font-bold"
              style={{
                fontSize: isLongYear ? '14px' : '22px',
                letterSpacing: '0px',
                paddingBottom: '4px',
              }}
            >
              {item.year}
            </span>
          </div>

          {/* Stem */}
          <div style={{ width: '2px', height: '20px', background: '#1B5E3B', opacity: 0.5 }} />

          {/* Icon circle */}
          <div
            className="flex items-center justify-center rounded-full border-2 border-[#1B5E3B] bg-white text-[#1B5E3B]"
            style={{ width: '44px', height: '44px', fontSize: '18px' }}
          >
            {item.icon}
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