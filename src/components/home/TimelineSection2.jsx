import React, { useRef, useState } from 'react';

const WAVE_URL = 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/12ece1b66_img-onda-linha-do-tempo.png';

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

export default function TimelineSection2({ get }) {
  const [current, setCurrent] = useState(0);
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
    if (trackRef.current) {
      trackRef.current.style.cursor = 'grab';
      const itemW = trackRef.current.offsetWidth;
      const idx = Math.round(trackRef.current.scrollLeft / itemW);
      setCurrent(Math.max(0, Math.min(idx, ITEMS.length - 1)));
    }
  };

  const goTo = (i) => {
    setCurrent(i);
    if (trackRef.current) {
      trackRef.current.scrollTo({ left: i * trackRef.current.offsetWidth, behavior: 'smooth' });
    }
  };

  return (
    <section className="w-full bg-white py-8 md:py-16 overflow-hidden" aria-label="Nossa história">
      {/* Title */}
      <h2
        className="text-center font-nunito font-extrabold text-[#1B5E3B] mb-10"
        style={{ fontSize: 'clamp(1.8rem, 3vw, 2.8rem)' }}
      >
        Nossa história
      </h2>

      {/* Carousel */}
      <div
        ref={trackRef}
        onMouseDown={onMouseDown}
        onMouseMove={onMouseMove}
        onMouseUp={onMouseUp}
        onMouseLeave={onMouseUp}
        className="hide-scrollbar"
        style={{
          overflowX: 'auto',
          overflowY: 'hidden',
          cursor: 'grab',
          userSelect: 'none',
          scrollSnapType: 'x mandatory',
          msOverflowStyle: 'none',
          scrollbarWidth: 'none',
        }}
      >
        <div className="flex" style={{ width: `${ITEMS.length * 100}vw` }}>
          {ITEMS.map((item) => (
            <div
              key={item.year}
              style={{ width: '100vw', flexShrink: 0, scrollSnapAlign: 'center' }}
              className="flex flex-col items-center"
            >
              {/* Wave + Leaf composite */}
              <div className="relative w-full flex items-center justify-center" style={{ height: 220 }}>
                {/* Wave image — full width, vertically centered */}
                <img
                  src={WAVE_URL}
                  alt=""
                  draggable={false}
                  style={{
                    position: 'absolute',
                    top: '50%',
                    left: 0,
                    width: '100%',
                    height: 'auto',
                    transform: 'translateY(-50%)',
                    objectFit: 'cover',
                    pointerEvents: 'none',
                  }}
                />
                {/* Leaf PNG — centered on the wave */}
                <img
                  src={item.leafImg}
                  alt={item.year}
                  draggable={false}
                  style={{
                    position: 'relative',
                    zIndex: 2,
                    height: 200,
                    objectFit: 'contain',
                  }}
                />
              </div>

              {/* Text */}
              <p
                className="text-gray-600 text-sm leading-relaxed text-center mt-6 px-8"
                style={{ maxWidth: 380 }}
              >
                {get(item.key, item.defaultText)}
              </p>
            </div>
          ))}
        </div>
      </div>

      {/* Bullets */}
      <div className="flex justify-center gap-2 mt-8">
        {ITEMS.map((_, i) => (
          <button
            key={i}
            onClick={() => goTo(i)}
            className={`w-2.5 h-2.5 rounded-full transition-colors ${i === current ? 'bg-[#1B5E3B]' : 'bg-gray-300'}`}
            aria-label={`Ir para ${ITEMS[i].year}`}
          />
        ))}
      </div>
    </section>
  );
}