import React, { useState, useEffect, useRef } from 'react';

const ITEMS = [
  {
    title: 'O poder do chá',
    text: 'Bem-estar em forma de chá – o que está por trás de cada gole de Feel Good.',
  },
  {
    title: 'Estar presente',
    text: 'nas pequenas pausas do seu dia a dia é bem mais do que oferecer um chá refrescante: é te apresentar o sabor de uma vida mais leve e equilibrada.',
  },
  {
    title: 'Nossos chás',
    text: 'ajudam a manter a energia e a reduzir o estresse pra seguir na rotina. Nossos compostos naturais — como catequinas, flavonoides e taninos — também atuam como escudos invisíveis que protegem o corpo, fortalecendo a imunidade.',
  },
  {
    title: 'Sem açúcar',
    text: 'Tudo isso sem açúcar e sem conservantes.',
  },
  {
    title: 'Tem espaço',
    text: 'Tem espaço pro sabor sem colocar a saúde em risco. Abra espaço pra isso na sua rotina também.',
  },
  {
    title: 'Lembre-se',
    text: 'escolher viver o momento é garantir bem-estar para todos as outras horas do dia. Da vida.',
  },
];

export default function PorQueFeelGoodSection() {
  const [current, setCurrent] = useState(0);
  const timerRef = useRef(null);

  const startTimer = () => {
    clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setCurrent(i => (i + 1) % ITEMS.length);
    }, 15000);
  };

  useEffect(() => {
    startTimer();
    return () => clearInterval(timerRef.current);
  }, []);

  const goTo = (i) => {
    setCurrent(i);
    startTimer();
  };

  return (
    <section className="w-full bg-white py-12 md:py-16 px-4" aria-label="Por que escolher Feel Good?">
      <h2
        className="text-center font-nunito font-extrabold text-[#1B5E3B] mb-8 md:mb-12"
        style={{ fontSize: 'clamp(1.8rem, 3vw, 2.8rem)' }}
      >
        Por que escolher Feel Good?
      </h2>

      <div className="flex justify-center">
        {/* Mobile image */}
        <img
          src="https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/a842dc627_RODA_MOBILE1.png"
          alt="Por que escolher Feel Good - infográfico"
          className="w-full max-w-sm object-contain block md:hidden"
          draggable={false}
        />
        {/* Desktop image */}
        <img
          src="https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/5a713b2bd_RODA_PORQUE_FG.png"
          alt="Por que escolher Feel Good - infográfico"
          className="w-full max-w-3xl object-contain hidden md:block"
          draggable={false}
        />
      </div>

      {/* Mobile-only highlight panel */}
      <div className="md:hidden mt-6 px-2">
        <div className="bg-[#f0f7f2] border border-[#c8e6d4] rounded-2xl p-6 text-center min-h-[140px] flex flex-col items-center justify-center transition-all duration-500">
          <h3 className="font-nunito font-extrabold text-[#1B5E3B] text-xl mb-2">
            {ITEMS[current].title}
          </h3>
          <p className="text-gray-600 text-sm leading-relaxed">
            {ITEMS[current].text}
          </p>
        </div>

        {/* Dots */}
        <div className="flex justify-center gap-2 mt-4">
          {ITEMS.map((_, i) => (
            <button
              key={i}
              onClick={() => goTo(i)}
              className={`w-2.5 h-2.5 rounded-full transition-colors ${i === current ? 'bg-[#1B5E3B]' : 'bg-gray-300'}`}
              aria-label={`Ver ${ITEMS[i].title}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}