import React, { useState } from 'react';

const ITEMS = [
  {
    year: '2007',
    img: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/7d02bb25b_1.png',
    defaultText: 'Sinal verde para o chá verde, o pioneiro em chás saudáveis zero caloria. Começava ali uma história de sucesso, do tamanho de uma lata 330 ml.',
    key: 'timeline2_2007_text',
  },
  {
    year: '2012-2014',
    img: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/bfe6e7a11_2.png',
    defaultText: 'As prateleiras já estavam coloridas: chá verde, branco, vermelho... um portfólio amplo e consolidado, com sucessos recentes como o queridinho chá branco com lichia.',
    key: 'timeline2_2012_text',
  },
  {
    year: '2017-2018',
    img: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/bdb65e8f7_3.png',
    defaultText: 'O tempo das frutas exóticas. Chá amarelo com a superfruta Physalis, chá branco com Pitaya, a "fruta do dragão." Cores e sabores na boca do povo.',
    key: 'timeline2_2017_text',
  },
  {
    year: '2022',
    img: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/5e050b5c9_4.png',
    defaultText: 'De cara nova! Aqui, ganhamos novas versões de embalagem. Por exemplo, o lançamento da de 200ml para o nosso público "on the go".',
    key: 'timeline2_2022_text',
  },
  {
    year: '2023',
    img: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/f33344dd6_5.png',
    defaultText: 'O lançamento do Chá Verde com Yuzu, direto do Japão. A última tendência em sabores cítricos.',
    key: 'timeline2_2023_text',
  },
  {
    year: '2026',
    img: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/ac08f7fcd_6.png',
    defaultText: 'Aguarde novidades!',
    key: 'timeline2_2026_text',
  },
];

export default function TimelineSection2({ get }) {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent(i => Math.max(0, i - 1));
  const next = () => setCurrent(i => Math.min(ITEMS.length - 1, i + 1));

  const item = ITEMS[current];

  return (
    <section className="w-full bg-white py-8 md:py-16" aria-label="Nossa história">
      <h2
        className="text-center font-nunito font-extrabold text-[#1B5E3B] mb-8"
        style={{ fontSize: 'clamp(1.8rem, 3vw, 2.8rem)' }}
      >
        Nossa história
      </h2>

      {/* Slide */}
      <div className="relative w-full select-none">
        {/* PNG full width */}
        <img
          src={item.img}
          alt={item.year}
          className="w-full object-contain"
          draggable={false}
          style={{ marginBottom: '-10%' }}
        />

        {/* Nav arrows */}
        <button
          onClick={prev}
          disabled={current === 0}
          className="absolute left-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 shadow flex items-center justify-center text-[#1B5E3B] hover:bg-white disabled:opacity-20 transition"
          aria-label="Anterior"
        >
          ‹
        </button>
        <button
          onClick={next}
          disabled={current === ITEMS.length - 1}
          className="absolute right-4 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 shadow flex items-center justify-center text-[#1B5E3B] hover:bg-white disabled:opacity-20 transition"
          aria-label="Próximo"
        >
          ›
        </button>
      </div>

      {/* Text below image */}
      <div className="flex justify-center mt-1 px-6">
        <p className="text-gray-600 text-sm md:text-base leading-relaxed text-center max-w-xl">
          {get(item.key, item.defaultText)}
        </p>
      </div>

      {/* Bullets */}
      <div className="flex justify-center gap-2 mt-3">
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