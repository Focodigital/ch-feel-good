import React, { useRef, useState, useEffect } from 'react';

const WAVE_URL = 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/ebab37573_img-timeline-inteira.png';

const ITEMS = [
  {
    year: '2007',
    leafImg: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/b0d34ede3_img-2007.png',
    defaultText: 'Sinal verde para o chá verde, o pioneiro em chás saudáveis zero caloria. Começava ali uma história de sucesso, do tamanho de uma lata 330 ml.',
    key: 'timeline2_2007_text',
  },
  {
    year: '2012-2014',
    leafImg: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/bb795ba66_img-2012-2014.png',
    defaultText: 'As prateleiras já estavam coloridas: chá verde, branco, vermelho... um portfólio amplo e consolidado, com sucessos recentes como o queridinho chá branco com lichia.',
    key: 'timeline2_2012_text',
  },
  {
    year: '2017-2018',
    leafImg: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/b56c35759_img-2017-2018.png',
    defaultText: 'O tempo das frutas exóticas. Chá amarelo com a superfruta Physalis, chá branco com Pitaya, a "fruta do dragão." Cores e sabores na boca do povo.',
    key: 'timeline2_2017_text',
  },
  {
    year: '2022',
    leafImg: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/aa531615a_img-2022.png',
    defaultText: 'De cara nova! Aqui, ganhamos novas versões de embalagem. Por exemplo, o lançamento da de 200ml para o nosso público "on the go".',
    key: 'timeline2_2022_text',
  },
  {
    year: '2023',
    leafImg: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/7acfc7dac_img-2023.png',
    defaultText: 'O lançamento do Chá Verde com Yuzu, direto do Japão. A última tendência em sabores cítricos.',
    key: 'timeline2_2023_text',
  },
  {
    year: '2026',
    leafImg: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/dbefb21c7_img-2026.png',
    defaultText: 'Aguarde novidades!',
    key: 'timeline2_2026_text',
  },
];

const ITEM_WIDTH = 220; // px per item
const TOTAL_WIDTH = ITEMS.length * ITEM_WIDTH;

export default function TimelineSection2({ get }) {
  const [current, setCurrent] = useState(0);
  const trackRef = useRef(null);

  const scrollToItem = (i) => {
    setCurrent(i);
    if (!trackRef.current) return;
    const containerW = trackRef.current.offsetWidth;
    const itemCenter = i * ITEM_WIDTH + ITEM_WIDTH / 2;
    const scrollX = itemCenter - containerW / 2;
    trackRef.current.scrollTo({ left: scrollX, behavior: 'smooth' });
  };

  // Detect which item is centered on scroll
  const onScroll = () => {
    if (!trackRef.current) return;
    const containerW = trackRef.current.offsetWidth;
    const center = trackRef.current.scrollLeft + containerW / 2;
    const idx = Math.round((center - ITEM_WIDTH / 2) / ITEM_WIDTH);
    setCurrent(Math.max(0, Math.min(idx, ITEMS.length - 1)));
  };

  // On mount, scroll to first item centered
  useEffect(() => {
    scrollToItem(0);
  }, []);

  return (
    <section className="w-full bg-white py-8 md:py-16" aria-label="Nossa história">
      <h2
        className="text-center font-nunito font-extrabold text-[#1B5E3B] mb-10"
        style={{ fontSize: 'clamp(1.8rem, 3vw, 2.8rem)' }}
      >
        Nossa história
      </h2>

      {/* Scrollable container */}
      <div
        ref={trackRef}
        onScroll={onScroll}
        className="hide-scrollbar"
        style={{
          overflowX: 'auto',
          overflowY: 'hidden',
          msOverflowStyle: 'none',
          scrollbarWidth: 'none',
          cursor: 'default',
        }}
      >
        {/* Inner track — fixed total width */}
        <div style={{ width: TOTAL_WIDTH, position: 'relative' }}>

          {/* Wave image — stretches across all items */}
          <img
            src={WAVE_URL}
            alt=""
            draggable={false}
            style={{
              position: 'absolute',
              top: 0,
              left: 0,
              width: '100%',
              height: '100%',
              objectFit: 'fill',
              pointerEvents: 'none',
              zIndex: 0,
            }}
          />

          {/* Items row */}
          <div
            style={{
              display: 'flex',
              width: TOTAL_WIDTH,
              position: 'relative',
              zIndex: 1,
            }}
          >
            {ITEMS.map((item) => (
              <div
                key={item.year}
                style={{
                  width: ITEM_WIDTH,
                  flexShrink: 0,
                  display: 'flex',
                  flexDirection: 'column',
                  alignItems: 'center',
                  paddingBottom: 24,
                }}
              >
                <img
                  src={item.leafImg}
                  alt={item.year}
                  draggable={false}
                  style={{ width: 110, objectFit: 'contain', display: 'block' }}
                />
                <p
                  className="text-gray-600 text-xs leading-relaxed text-center mt-4 px-3"
                  style={{ maxWidth: ITEM_WIDTH - 20 }}
                >
                  {get(item.key, item.defaultText)}
                </p>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Bullets */}
      <div className="flex justify-center gap-2 mt-6">
        {ITEMS.map((item, i) => (
          <button
            key={i}
            onClick={() => scrollToItem(i)}
            className={`w-2.5 h-2.5 rounded-full transition-colors ${i === current ? 'bg-[#1B5E3B]' : 'bg-gray-300'}`}
            aria-label={`Ir para ${item.year}`}
          />
        ))}
      </div>
    </section>
  );
}