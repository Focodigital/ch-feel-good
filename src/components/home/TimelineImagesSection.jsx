import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';

const SLIDES = [
  {
    image: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/7f6fbff8f_1.png',
    year: '2007',
    titleKey: 'timeline_img_2007_title',
    textKey: 'timeline_img_2007_text',
    defaultTitle: 'O COMEÇO DE TUDO.',
    defaultText: 'O primeiro chá verde gelado chega às prateleiras. Uma novidade para o mercado. Um novo jeito de se refrescar.',
  },
  {
    image: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/822006da5_2.png',
    year: '2012–2014',
    titleKey: 'timeline_img_2012_title',
    textKey: 'timeline_img_2012_text',
    defaultTitle: 'A LEVEZA GANHA NOVOS SABORES.',
    defaultText: 'O portfólio cresce. Novas combinações, novos tipos de chá. Mais opções para quem quer variar sem abrir mão do que importa.',
  },
  {
    image: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/5ab67782d_3.png',
    year: '2017–2018',
    titleKey: 'timeline_img_2017_title',
    textKey: 'timeline_img_2017_text',
    defaultTitle: 'INOVAR TAMBÉM FAZ PARTE DO CAMINHO.',
    defaultText: 'Frutas diferentes, combinações inesperadas. A leveza continua, o sabor evolui.',
  },
  {
    image: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/05b1e5447_4.png',
    year: '2022',
    titleKey: 'timeline_img_2022_title',
    textKey: 'timeline_img_2022_text',
    defaultTitle: 'MAIS LEVE ATÉ NA ROTINA.',
    defaultText: 'Novas embalagens e novos formatos pensados para acompanhar o dia de quem está sempre em movimento.',
  },
  {
    image: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/430c0763c_5.png',
    year: '2023',
    titleKey: 'timeline_img_2023_title',
    textKey: 'timeline_img_2023_text',
    defaultTitle: 'DE LONGE, MAS COM TUDO A VER.',
    defaultText: 'O yuzu chega ao portfólio. Um sabor que atravessa o mundo, mantendo a mesma proposta de sempre: surpreender sem exagerar.',
  },
  {
    image: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/2d6b35978_6.png',
    year: '2026',
    titleKey: 'timeline_img_2026_title',
    textKey: 'timeline_img_2026_text',
    defaultTitle: 'A GENTE CONTINUA.',
    defaultText: 'Porque manter a leveza não é ponto de chegada. É uma escolha constante.',
  },
];

function SlideItem({ slide, scrollYProgress, index, total, get, dotsRef }) {
  const start = index / total;
  const end = (index + 1) / total;
  const midIn = start + 0.04 / total;
  const midOut = end - 0.04 / total;

  const opacity = useTransform(
    scrollYProgress,
    [start, midIn, midOut, end],
    [0, 1, 1, 0]
  );

  const y = useTransform(
    scrollYProgress,
    [start, midIn, midOut, end],
    [30, 0, 0, -30]
  );

  return (
    <motion.div
      style={{ opacity }}
      className="absolute inset-0 flex flex-col items-center justify-center"
    >
      {/* Wrapper que limita a largura para as imagens não ficarem pequenas */}
      <div className="flex flex-col items-center w-full" style={{ maxWidth: '1280px' }}>
        {/* Image */}
        <img
          src={slide.image}
          alt={slide.year}
          className="w-full object-contain"
        />

        {/* Text below image */}
        <motion.div style={{ y }} className="text-center px-8 mt-2 w-full">
          <p className="text-[#1B5E3B] font-bold text-sm md:text-base mb-1">
            {get(slide.titleKey, slide.defaultTitle)}
          </p>
          <p className="text-gray-500 text-sm leading-relaxed" style={{ textWrap: 'balance' }}>
            {get(slide.textKey, slide.defaultText)}
          </p>
        </motion.div>
      </div>
    </motion.div>
  );
}

function ActiveDot({ scrollYProgress, index, total }) {
  const start = index / total;
  const end = (index + 1) / total;

  const scale = useTransform(scrollYProgress, [start, start + 0.02 / total, end - 0.02 / total, end], [1, 1.3, 1.3, 1]);
  const bg = useTransform(scrollYProgress, [start, start + 0.02 / total, end - 0.02 / total, end], ['#9fc98a', '#1B5E3B', '#1B5E3B', '#9fc98a']);

  return (
    <motion.div
      style={{ scale, backgroundColor: bg }}
      className="w-2.5 h-2.5 rounded-full border border-[#1B5E3B]"
    />
  );
}

export default function TimelineImagesSection() {
  const containerRef = useRef(null);

  const { data: siteContents = [] } = useQuery({
    queryKey: ['site-content-timeline-img'],
    queryFn: () => base44.entities.SiteContent.list(),
  });

  const get = (key, fallback) => {
    const found = siteContents.find(c => c.section_key === key);
    return found?.value || fallback;
  };

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ['start start', 'end end'],
  });

  // Height: each slide gets ~80vh of scroll space
  const totalVh = SLIDES.length * 80;

  return (
    <div ref={containerRef} style={{ height: `${totalVh}vh` }}>
      <section
        className="sticky top-0 w-full bg-white overflow-hidden flex items-center justify-center"
        style={{ height: '100vh' }}
      >
        {/* Central container — full width, centered content */}
        <div className="relative w-full" style={{ height: '100vh' }}>
          {/* Slides stacked */}
          {SLIDES.map((slide, i) => (
            <SlideItem
              key={i}
              slide={slide}
              scrollYProgress={scrollYProgress}
              index={i}
              total={SLIDES.length}
              get={get}
            />
          ))}

          {/* Dots — fixed at bottom of the centered container */}
          <div className="absolute bottom-10 left-1/2 -translate-x-1/2 flex gap-1.5 z-20">
            {SLIDES.map((_, i) => (
              <ActiveDot
                key={i}
                scrollYProgress={scrollYProgress}
                index={i}
                total={SLIDES.length}
              />
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}