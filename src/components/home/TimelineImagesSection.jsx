import React, { useState, useRef } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';

const SLIDES = [
  {
    image: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/26e886d6a_1.png',
    year: '2007',
    titleKey: 'timeline_img_2007_title',
    textKey: 'timeline_img_2007_text',
    defaultTitle: 'O COMEÇO DE TUDO.',
    defaultText: 'O primeiro chá verde gelado chega às prateleiras. Uma novidade para o mercado. Um novo jeito de se refrescar.',
  },
  {
    image: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/0e4ada94e_2.png',
    year: '2012–2014',
    titleKey: 'timeline_img_2012_title',
    textKey: 'timeline_img_2012_text',
    defaultTitle: 'A LEVEZA GANHA NOVOS SABORES.',
    defaultText: 'O portfólio cresce. Novas combinações, novos tipos de chá. Mais opções para quem quer variar sem abrir mão do que importa.',
  },
  {
    image: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/6b3f0d92d_3.png',
    year: '2017–2018',
    titleKey: 'timeline_img_2017_title',
    textKey: 'timeline_img_2017_text',
    defaultTitle: 'INOVAR TAMBÉM FAZ PARTE DO CAMINHO.',
    defaultText: 'Frutas diferentes, combinações inesperadas. A leveza continua, o sabor evolui.',
  },
  {
    image: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/665b816a2_4.png',
    year: '2022',
    titleKey: 'timeline_img_2022_title',
    textKey: 'timeline_img_2022_text',
    defaultTitle: 'MAIS LEVE ATÉ NA ROTINA.',
    defaultText: 'Novas embalagens e novos formatos pensados para acompanhar o dia de quem está sempre em movimento.',
  },
  {
    image: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/b24eeb254_5.png',
    year: '2023',
    titleKey: 'timeline_img_2023_title',
    textKey: 'timeline_img_2023_text',
    defaultTitle: 'DE LONGE, MAS COM TUDO A VER.',
    defaultText: 'O yuzu chega ao portfólio. Um sabor que atravessa o mundo, mantendo a mesma proposta de sempre: surpreender sem exagerar.',
  },
  {
    image: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/e2516a492_6.png',
    year: '2026',
    titleKey: 'timeline_img_2026_title',
    textKey: 'timeline_img_2026_text',
    defaultTitle: 'A GENTE CONTINUA.',
    defaultText: 'Porque manter a leveza não é ponto de chegada. É uma escolha constante.',
  },
];

export default function TimelineImagesSection() {
  const [current, setCurrent] = useState(0);
  const dragStartX = useRef(null);
  const hoverTimerRef = useRef(null);

  const { data: siteContents = [] } = useQuery({
    queryKey: ['site-content-timeline-img'],
    queryFn: () => base44.entities.SiteContent.list(),
  });

  const get = (key, fallback) => {
    const found = siteContents.find(c => c.section_key === key);
    return found?.value || fallback;
  };

  const handleMouseDown = (e) => { dragStartX.current = e.clientX; };
  const handleMouseUp = (e) => {
    if (dragStartX.current === null) return;
    const diff = dragStartX.current - e.clientX;
    if (diff > 50) setCurrent(i => Math.min(SLIDES.length - 1, i + 1));
    else if (diff < -50) setCurrent(i => Math.max(0, i - 1));
    dragStartX.current = null;
  };

  // Hover on bullet: after short delay, navigate to that slide
  const handleBulletMouseEnter = (i) => {
    hoverTimerRef.current = setTimeout(() => {
      setCurrent(i);
    }, 300);
  };

  const handleBulletMouseLeave = () => {
    clearTimeout(hoverTimerRef.current);
  };

  const slide = SLIDES[current];

  return (
    <section
      className="w-full bg-white pb-10 select-none"
      onMouseDown={handleMouseDown}
      onMouseUp={handleMouseUp}
      style={{ cursor: 'grab' }}
    >
      {/* Image — smaller */}
      <div className="flex justify-center">
        <div className="relative w-full max-w-md overflow-hidden" style={{ height: '220px' }}>
          <AnimatePresence mode="wait">
            <motion.img
              key={current}
              src={slide.image}
              alt={slide.year}
              initial={{ opacity: 0, x: 40 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -40 }}
              transition={{ duration: 0.4 }}
              className="w-full h-full object-contain"
            />
          </AnimatePresence>
        </div>
      </div>

      {/* Text — immediately below image */}
      <AnimatePresence mode="wait">
        <motion.div
          key={current + '-text'}
          initial={{ opacity: 0, y: 6 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -6 }}
          transition={{ duration: 0.3 }}
          className="text-center px-8 mt-3"
        >
          <p className="text-[#1B5E3B] font-bold text-sm md:text-base mb-1">
            {get(slide.titleKey, slide.defaultTitle)}
          </p>
          <p className="text-gray-500 text-sm leading-relaxed max-w-sm mx-auto">
            {get(slide.textKey, slide.defaultText)}
          </p>
        </motion.div>
      </AnimatePresence>

      {/* Bullets — right below text */}
      <div className="flex justify-center gap-3 mt-4">
        {SLIDES.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            onMouseEnter={() => handleBulletMouseEnter(i)}
            onMouseLeave={handleBulletMouseLeave}
            className={`w-2.5 h-2.5 rounded-full transition-all duration-300 ${
              i === current ? 'bg-[#1B5E3B] scale-125' : 'border border-[#1B5E3B] bg-transparent hover:bg-[#1B5E3B]/30'
            }`}
            aria-label={`Ir para ${SLIDES[i].year}`}
          />
        ))}
      </div>
    </section>
  );
}