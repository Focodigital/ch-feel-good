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

  const nextIndex = (current + 1) % ITEMS.length;
  const leftItem = ITEMS[current];
  const rightItem = ITEMS[nextIndex];

  return (
    <section className="w-full bg-white overflow-hidden py-8 md:py-12" aria-label="Linha do tempo">
      {/* Two leaves connected by wave */}
      <div className="relative w-full flex items-end justify-between px-8 md:px-16" style={{ minHeight: 260 }}>
        {/* Left leaf */}
        <AnimatePresence mode="wait">
          <motion.div
            key={'left-' + current}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: -20 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center z-10"
            style={{ flex: '0 0 auto' }}
          >
            <img src={leftItem.leafImg} alt={leftItem.year} className="w-36 md:w-48 object-contain" />
          </motion.div>
        </AnimatePresence>

        {/* Wave connecting the two leaves */}
        <div className="flex-1 mx-0 relative" style={{ height: 60 }}>
          <img
            src="https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/12ece1b66_img-onda-linha-do-tempo.png"
            alt=""
            className="absolute inset-0 w-full h-full"
            style={{ objectFit: 'fill' }}
            aria-hidden="true"
          />
        </div>

        {/* Right leaf */}
        <AnimatePresence mode="wait">
          <motion.div
            key={'right-' + current}
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            exit={{ opacity: 0, x: 20 }}
            transition={{ duration: 0.4 }}
            className="flex flex-col items-center z-10"
            style={{ flex: '0 0 auto' }}
          >
            <img src={rightItem.leafImg} alt={rightItem.year} className="w-36 md:w-48 object-contain" />
          </motion.div>
        </AnimatePresence>
      </div>

      {/* Texts for both items */}
      <div className="grid grid-cols-2 gap-8 px-8 md:px-16 mt-4">
        <AnimatePresence mode="wait">
          <motion.p
            key={'lt-' + current}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="text-gray-700 text-sm md:text-base leading-relaxed text-center"
          >
            {get(leftItem.key, leftItem.defaultText)}
          </motion.p>
        </AnimatePresence>
        <AnimatePresence mode="wait">
          <motion.p
            key={'rt-' + current}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.3 }}
            className="text-gray-700 text-sm md:text-base leading-relaxed text-center"
          >
            {get(rightItem.key, rightItem.defaultText)}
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