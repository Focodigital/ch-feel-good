import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const ITEMS = [
  {
    year: '2007',
    img: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/a91aeac73_1.png',
    text: 'Sinal verde para o chá verde, o pioneiro em chás saudáveis zero caloria. Começava ali uma história de sucesso, do tamanho de uma lata 330 ml.',
  },
  {
    year: '2012-2014',
    img: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/1c4dfc1c8_2.png',
    text: 'As prateleiras já estavam coloridas: chá verde, branco, vermelho... um portfólio amplo e consolidado, com sucessos recentes como o queridinho chá branco com lichia.',
  },
  {
    year: '2017-2018',
    img: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/87c0fc481_3.png',
    text: 'O tempo das frutas exóticas. Chá amarelo com a superfruta Physalis, chá branco com Pitaya, a "fruta do dragão." Cores e sabores na boca do povo.',
  },
  {
    year: '2022',
    img: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/a26b05f1c_4.png',
    text: 'De cara nova! Aqui, ganhamos novas versões de embalagem. Por exemplo, o lançamento da de 200ml para o nosso público "on the go".',
  },
  {
    year: '2023',
    img: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/41f0a0fae_5.png',
    text: 'O lançamento do Chá Verde com Yuzu, direto do Japão. A última tendência em sabores cítricos.',
  },
  {
    year: '2026',
    img: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/ab7520a3f_6.png',
    text: 'Aguarde novidades!',
  },
];

export default function TimelineSection2() {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent(i => Math.max(0, i - 1));
  const next = () => setCurrent(i => Math.min(ITEMS.length - 1, i + 1));

  const item = ITEMS[current];

  return (
    <section className="w-full bg-white pt-0 pb-8" aria-label="Nossa história">

      {/* Slide with image + year overlay */}
      <div className="relative w-full select-none">

        {/* Mobile */}
        <div className="block md:hidden overflow-hidden relative" style={{ height: '180px' }}>
          <img
            src={item.img}
            alt={item.year}
            className="w-full"
            draggable={false}
            style={{ transform: 'scale(2.4)', transformOrigin: '50% 38%', marginTop: '60px' }}
          />
          {/* Year overlay on leaf */}
          <div className="absolute inset-0 flex items-start justify-center" style={{ paddingTop: '18px' }}>
            <span className="text-white font-bold text-sm drop-shadow-lg">{item.year}</span>
          </div>
        </div>

        {/* Desktop */}
        <div className="hidden md:block overflow-hidden relative" style={{ height: '320px' }}>
          <img
            src={item.img}
            alt={item.year}
            className="w-full"
            draggable={false}
            style={{ transform: 'scale(1.8)', transformOrigin: '50% 38%', marginTop: '80px' }}
          />
          {/* Year overlay on leaf */}
          <div className="absolute inset-0 flex items-start justify-center" style={{ paddingTop: '40px' }}>
            <span className="text-white font-bold text-xl drop-shadow-lg">{item.year}</span>
          </div>
        </div>

        {/* Nav arrows */}
        <button
          onClick={prev}
          disabled={current === 0}
          className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 shadow flex items-center justify-center text-[#1B5E3B] hover:bg-white disabled:opacity-20 transition text-xl font-bold"
          aria-label="Anterior"
        >
          ‹
        </button>
        <button
          onClick={next}
          disabled={current === ITEMS.length - 1}
          className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 shadow flex items-center justify-center text-[#1B5E3B] hover:bg-white disabled:opacity-20 transition text-xl font-bold"
          aria-label="Próximo"
        >
          ›
        </button>
      </div>

      {/* Text below */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
          className="flex justify-center mt-4 px-6"
        >
          <p className="text-gray-600 text-sm md:text-base leading-relaxed text-center max-w-xl">
            {item.text}
          </p>
        </motion.div>
      </AnimatePresence>

      {/* Bullets */}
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