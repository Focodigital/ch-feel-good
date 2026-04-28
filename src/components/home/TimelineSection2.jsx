import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const ITEMS = [
  {
    year: '2007',
    text: 'Sinal verde para o chá verde, o pioneiro em chás saudáveis zero caloria. Começava ali uma história de sucesso, do tamanho de uma lata 330 ml.',
  },
  {
    year: '2012',
    text: 'As prateleiras já estavam coloridas: chá verde, branco, vermelho... um portfólio amplo e consolidado, com sucessos recentes como o queridinho chá branco com lichia.',
  },
  {
    year: '2017',
    text: 'O tempo das frutas exóticas. Chá amarelo com a superfruta Physalis, chá branco com Pitaya, a "fruta do dragão." Cores e sabores na boca do povo.',
  },
  {
    year: '2022',
    text: 'De cara nova! Aqui, ganhamos novas versões de embalagem. Por exemplo, o lançamento da de 200ml para o nosso público "on the go".',
  },
  {
    year: '2023',
    text: 'O lançamento do Chá Verde com Yuzu, direto do Japão. A última tendência em sabores cítricos.',
  },
  {
    year: '2026',
    text: 'Aguarde novidades!',
  },
];

// SVG leaf shape path (pointing up)
function LeafIcon({ year, active, onClick, index }) {
  return (
    <button
      onClick={onClick}
      className="flex flex-col items-center gap-1 group focus:outline-none"
      aria-label={`Ver ano ${year}`}
    >
      {/* Leaf */}
      <div className="relative flex items-center justify-center" style={{ width: 64, height: 76 }}>
        <svg viewBox="0 0 64 76" width="64" height="76" className="absolute inset-0">
          <path
            d="M32 2 C32 2, 62 20, 62 44 C62 62, 48 74, 32 74 C16 74, 2 62, 2 44 C2 20, 32 2, 32 2 Z"
            fill={active ? '#1B5E3B' : '#2D8B5E'}
            stroke={active ? '#0F3A24' : 'transparent'}
            strokeWidth="2"
            className="transition-all duration-300"
            style={{ filter: active ? 'drop-shadow(0 4px 12px rgba(27,94,59,0.5))' : 'none' }}
          />
        </svg>
        <span
          className="relative z-10 text-white font-bold text-xs leading-tight text-center select-none"
          style={{ fontSize: year.length > 4 ? '9px' : '11px' }}
        >
          {year}
        </span>
      </div>

      {/* Dot below leaf */}
      <div
        className={`w-4 h-4 rounded-full border-2 flex items-center justify-center transition-all duration-300 ${
          active ? 'bg-[#1B5E3B] border-[#0F3A24]' : 'bg-white border-[#1B5E3B]'
        }`}
      >
        <span className="text-white font-bold" style={{ fontSize: '8px' }}>{index + 1}</span>
      </div>
    </button>
  );
}

export default function TimelineSection2() {
  const [current, setCurrent] = useState(0);

  const item = ITEMS[current];

  // Wave path for SVG line
  const waveD = "M0,30 C80,5 160,55 240,30 C320,5 400,55 480,30 C560,5 640,55 720,30 C800,5 880,55 960,30 C1040,5 1120,55 1200,30";

  return (
    <section className="w-full bg-white py-12 md:py-20 overflow-hidden" aria-label="Nossa história">
      <div className="max-w-5xl mx-auto px-6">

        {/* Title */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-10"
        >
          <h2 className="font-playfair text-3xl md:text-4xl font-bold text-[#1B5E3B]">Nossa história</h2>
        </motion.div>

        {/* Timeline visual */}
        <div className="relative w-full">
          {/* Wave SVG line */}
          <div className="absolute left-0 right-0" style={{ top: '68px', zIndex: 0 }}>
            <svg
              viewBox="0 0 1200 60"
              preserveAspectRatio="none"
              className="w-full"
              style={{ height: '40px' }}
            >
              <path d={waveD} stroke="#C8E6A0" strokeWidth="3" fill="none" />
            </svg>
          </div>

          {/* Leaves row */}
          <div className="relative z-10 flex justify-between items-end px-2 md:px-6">
            {ITEMS.map((it, i) => (
              <LeafIcon
                key={it.year}
                year={it.year}
                active={i === current}
                onClick={() => setCurrent(i)}
                index={i}
              />
            ))}
          </div>
        </div>

        {/* Text card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={current}
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -16 }}
            transition={{ duration: 0.35 }}
            className="mt-10 text-center"
          >
            <span className="inline-block text-[#1B5E3B] font-bold text-lg mb-2">{item.year}</span>
            <p className="text-gray-600 text-sm md:text-base leading-relaxed max-w-xl mx-auto">
              {item.text}
            </p>
          </motion.div>
        </AnimatePresence>

      </div>
    </section>
  );
}