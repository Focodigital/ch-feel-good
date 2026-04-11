import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronLeft, ChevronRight } from 'lucide-react';

const ITEMS = [
  {
    year: '2007',
    leafImg: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/2aa827a91_img-2007.png',
    defaultText: 'Sinal verde para o chá verde, o pioneiro em chá saudáveis zero caloria. Começava ali uma história de sucesso, do tamanho de uma lata 330 ml.',
    key: 'timeline_2007_text',
  },
  {
    year: '2012-2014',
    leafImg: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/cc7f9faeb_img-2012-2014.png',
    defaultText: 'As prateleiras já estavam coloridas: chá verde, branco, vermelho... um portfólio amplo e consolidado, com sucessos recentes como o queridinho chá branco com lichia. Era hora de lançar as edições limitadas.',
    key: 'timeline_2012_text',
  },
  {
    year: '2017-2018',
    leafImg: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/d278ce677_img-2017-2018.png',
    defaultText: 'Eu sei o que vocês beberam nos verões passados. O tempo das frutas exóticas. Chá amarelo com a superfruta Physalis, chá branco com Pitaya, a "fruta do dragão." Cores e sabores na boca do povo.',
    key: 'timeline_2017_text',
  },
  {
    year: '2022',
    leafImg: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/7db291065_img-2022.png',
    defaultText: 'De cara nova! Aqui, ganhamos novas versões de embalagem. Por exemplo, o lançamento da de 200ml para o nosso público "on the go".',
    key: 'timeline_2022_text',
  },
  {
    year: '2023',
    leafImg: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/a63678507_img-2023.png',
    defaultText: 'Se a origem do chá vem da China, a grande novidade também vinha do outro lado do mundo. O lançamento do Chá Verde com Yuzu, direto do Japão. A última tendência em sabores cítricos.',
    key: 'timeline_2023_text',
  },
  {
    year: '2026',
    leafImg: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/c850a84f0_img-2026.png',
    defaultText: 'Aguarde novidades!',
    key: 'timeline_2026_text',
  },
];

export default function TimelineSection({ get }) {
  const [current, setCurrent] = useState(0);

  const prev = () => setCurrent(i => (i === 0 ? ITEMS.length - 1 : i - 1));
  const next = () => setCurrent(i => (i === ITEMS.length - 1 ? 0 : i + 1));

  const item = ITEMS[current];

  return (
    <section className="w-full bg-white overflow-hidden py-8 md:py-12" aria-label="Linha do tempo">
      {/* Wave + Leaf */}
      <div className="relative w-full" style={{ minHeight: 300 }}>
        {/* Wave line */}
        <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 w-full pointer-events-none">
          <img
            src="https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/2bb0a4d19_img-onda-linha-do-tempo.png"
            alt=""
            className="w-full"
            style={{ height: 60, objectFit: 'fill' }}
            aria-hidden="true"
          />
        </div>

        {/* Leaf carousel item */}
        <div className="relative z-10 flex flex-col items-center">
          <AnimatePresence mode="wait">
            <motion.div
              key={current}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
              transition={{ duration: 0.4 }}
              className="flex flex-col items-center"
            >
              <img
                src={item.leafImg}
                alt={item.year}
                className="w-40 md:w-56 object-contain"
                style={{ marginBottom: -8 }}
              />
            </motion.div>
          </AnimatePresence>
        </div>
      </div>

      {/* Text */}
      <div className="max-w-lg mx-auto px-6 text-center mt-6">
        <AnimatePresence mode="wait">
          <motion.p
            key={current}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.3 }}
            className="text-gray-700 text-base md:text-lg leading-relaxed"
          >
            {get(item.key, item.defaultText)}
          </motion.p>
        </AnimatePresence>
      </div>

      {/* Dots */}
      <div className="flex justify-center gap-2 mt-8">
        {ITEMS.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-3 h-3 rounded-full transition-colors ${i === current ? 'bg-[#1B5E3B]' : 'bg-gray-300'}`}
            aria-label={`Ir para ${ITEMS[i].year}`}
          />
        ))}
      </div>

      {/* Arrows */}
      <div className="flex justify-center gap-3 mt-4">
        <button
          onClick={prev}
          className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition-colors"
          aria-label="Anterior"
        >
          <ChevronLeft className="w-5 h-5 text-gray-600" />
        </button>
        <button
          onClick={next}
          className="w-10 h-10 rounded-full border border-gray-300 flex items-center justify-center hover:bg-gray-100 transition-colors"
          aria-label="Próximo"
        >
          <ChevronRight className="w-5 h-5 text-gray-600" />
        </button>
      </div>
    </section>
  );
}