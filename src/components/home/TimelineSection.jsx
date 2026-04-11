import React, { useRef, useState } from 'react';
import { motion } from 'framer-motion';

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
    defaultText: 'As prateleiras já estavam coloridas: chá verde, branco, vermelho... um portfólio amplo e consolidado, com sucessos recentes como o queridinho chá branco com lichia.',
    key: 'timeline_2012_text',
  },
  {
    year: '2017-2018',
    leafImg: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/d278ce677_img-2017-2018.png',
    defaultText: 'Eu sei o que vocês beberam nos verões passados. O tempo das frutas exóticas. Chá amarelo com a superfruta Physalis, chá branco com Pitaya, a "fruta do dragão."',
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
    defaultText: 'O lançamento do Chá Verde com Yuzu, direto do Japão. A última tendência em sabores cítricos.',
    key: 'timeline_2023_text',
  },
  {
    year: '2026',
    leafImg: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/c850a84f0_img-2026.png',
    defaultText: 'Aguarde novidades!',
    key: 'timeline_2026_text',
  },
];

const ITEM_WIDTH = 280;
const WAVE_URL = 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/12ece1b66_img-onda-linha-do-tempo.png';

export default function TimelineSection({ get }) {
  const trackRef = useRef(null);
  const isDragging = useRef(false);
  const startX = useRef(0);
  const scrollLeft = useRef(0);

  const onMouseDown = (e) => {
    isDragging.current = true;
    startX.current = e.pageX - trackRef.current.offsetLeft;
    scrollLeft.current = trackRef.current.scrollLeft;
    trackRef.current.style.cursor = 'grabbing';
  };

  const onMouseMove = (e) => {
    if (!isDragging.current) return;
    e.preventDefault();
    const x = e.pageX - trackRef.current.offsetLeft;
    const walk = x - startX.current;
    trackRef.current.scrollLeft = scrollLeft.current - walk;
  };

  const onMouseUp = () => {
    isDragging.current = false;
    if (trackRef.current) trackRef.current.style.cursor = 'grab';
  };

  const totalWidth = ITEMS.length * ITEM_WIDTH;

  return (
    <section className="w-full bg-white overflow-hidden py-8 md:py-16" aria-label="Linha do tempo">
      {/* Title */}
      <motion.h2
        initial={{ opacity: 0, y: 20 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        className="text-center font-nunito font-extrabold text-[#1B5E3B] mb-8 md:mb-12"
        style={{ fontSize: 'clamp(1.8rem, 3vw, 2.8rem)' }}
      >
        Nossa história
      </motion.h2>

      {/* Scrollable track */}
      <div
        ref={trackRef}
        className="overflow-x-auto hide-scrollbar"
        style={{ cursor: 'grab', userSelect: 'none' }}
        onMouseDown={onMouseDown}
        onMouseMove={onMouseMove}
        onMouseUp={onMouseUp}
        onMouseLeave={onMouseUp}
      >
        {/* Inner container — wide enough for all items */}
        <div className="relative" style={{ width: totalWidth, minWidth: '100%' }}>

          {/* Wave line — positioned vertically in the middle of leaf area */}
          <div
            className="absolute left-0 right-0 pointer-events-none"
            style={{ top: 60, height: 40 }}
          >
            <img
              src={WAVE_URL}
              alt=""
              aria-hidden="true"
              className="w-full h-full"
              style={{ objectFit: 'fill' }}
              draggable={false}
            />
          </div>

          {/* Items row */}
          <div className="flex" style={{ width: totalWidth }}>
            {ITEMS.map((item, i) => (
              <div
                key={item.year}
                className="flex flex-col items-center"
                style={{ width: ITEM_WIDTH, flexShrink: 0, paddingTop: 0 }}
              >
                {/* Leaf image — sits on the wave */}
                <div style={{ height: 140, display: 'flex', alignItems: 'flex-end' }}>
                  <img
                    src={item.leafImg}
                    alt={item.year}
                    draggable={false}
                    style={{ width: 100, objectFit: 'contain', display: 'block' }}
                  />
                </div>

                {/* Year */}
                <p className="font-nunito font-extrabold text-[#1B5E3B] mt-3 text-lg">
                  {item.year}
                </p>

                {/* Description */}
                <p className="text-gray-600 text-xs leading-relaxed text-center mt-2 px-4" style={{ maxWidth: 220 }}>
                  {get(item.key, item.defaultText)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}