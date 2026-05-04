import React, { useState, useEffect, useRef } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';

const PRODUCTS = [
  {
    id: 1,
    name: 'Chá Verde Original',
    img: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/5edb2f68c_img-01-cha-verde.png',
    color: '#2D8B5E',
    bg: '#EBF5EE',
    url: 'https://chafeelgood.com.br/cha-verde/',
  },
  {
    id: 2,
    name: 'Chá Vermelho Amora',
    img: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/3881d69ea_img-02-cha-amora.png',
    color: '#C0392B',
    bg: '#FAE8E6',
    url: 'https://chafeelgood.com.br/cha-vermelho-amora/',
  },
  {
    id: 3,
    name: 'Chá Branco Lichia',
    img: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/47837ffb6_img-03-cha-lichia.png',
    color: '#B8A020',
    bg: '#FAF6E6',
    url: 'https://chafeelgood.com.br/cha-branco-lichia/',
  },
  {
    id: 4,
    name: 'Chá Branco Pitaya',
    img: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/49801b323_img-04-cha-pitaya.png',
    color: '#D63384',
    bg: '#FAE6F2',
    url: 'https://chafeelgood.com.br/cha-branco-pitaya/',
  },
  {
    id: 5,
    name: 'Chá Verde Laranja e Gengibre',
    img: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/b17907813_img-05-cha-laranja.png',
    color: '#E67E22',
    bg: '#FBF1E6',
    url: 'https://chafeelgood.com.br/cha-verde-laranja-gengibre/',
  },
  {
    id: 6,
    name: 'Chá Verde Yuzu',
    img: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/d6b2a18bc_img-06-cha-yuzu.png',
    color: '#D4AC0D',
    bg: '#FBF8E6',
    url: 'https://chafeelgood.com.br/cha-verde-yuzu/',
  },
];

export default function NossosSaboresSection({ products: dbProducts = [] }) {
  const [current, setCurrent] = useState(0);
  const navigate = useNavigate();
  const timerRef = useRef(null);

  const resetTimer = () => {
    if (timerRef.current) clearInterval(timerRef.current);
    timerRef.current = setInterval(() => {
      setCurrent(i => (i + 1) % PRODUCTS.length);
    }, 15000);
  };

  useEffect(() => {
    resetTimer();
    return () => clearInterval(timerRef.current);
  }, []);

  const prev = () => { setCurrent(i => (i - 1 + PRODUCTS.length) % PRODUCTS.length); resetTimer(); };
  const next = () => { setCurrent(i => (i + 1) % PRODUCTS.length); resetTimer(); };

  const activeProduct = PRODUCTS[current];

  // Indices to show: prev, current, next (infinite wrap)
  const prevIdx = (current - 1 + PRODUCTS.length) % PRODUCTS.length;
  const nextIdx = (current + 1) % PRODUCTS.length;
  const visible = [prevIdx, current, nextIdx];

  return (
    <section
      className="w-full py-12 md:py-16 transition-colors duration-500"
      style={{ backgroundColor: activeProduct.bg }}
      aria-label="Nossos Sabores"
    >
      {/* Title */}
      <h2
        className="text-center font-nunito font-extrabold text-[#1B5E3B] mb-10"
        style={{ fontSize: 'clamp(1.8rem, 3vw, 2.8rem)' }}
      >
        Nossos Sabores
      </h2>

      {/* Carousel */}
      <div className="relative flex items-end justify-center gap-6 md:gap-16 px-14 min-h-[220px] md:min-h-[300px] overflow-hidden">

        {/* Prev arrow */}
        <button
          onClick={prev}
          className="absolute left-2 md:left-8 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 shadow flex items-center justify-center text-[#1B5E3B] text-2xl hover:bg-white transition z-10"
          aria-label="Anterior"
        >‹</button>

        {visible.map((idx, visiblePos) => {
          const product = PRODUCTS[idx];
          const isActive = idx === current;
          return (
            <div
              key={`${idx}-${visiblePos}`}
              onClick={() => {
                if (isActive) {
                  const dbProduct = dbProducts[idx];
                  if (dbProduct?.id) {
                    navigate(createPageUrl('ProductDetail') + `?id=${dbProduct.id}`);
                  }
                } else {
                  setCurrent(idx);
                }
              }}
              className="flex flex-col items-center cursor-pointer transition-all duration-300"
              style={{
                transform: isActive ? 'scale(1)' : 'scale(0.7)',
                opacity: isActive ? 1 : 0.5,
                flexShrink: 0,
                minWidth: isActive ? 0 : '80px',
              }}
            >
              <img
                src={product.img}
                alt={product.name}
                className="object-contain drop-shadow-lg"
                style={{
                  height: isActive ? '300px' : '180px',
                  maxWidth: isActive ? '360px' : '200px',
                  transition: 'height 0.3s, max-width 0.3s',
                }}
                draggable={false}
              />
              {isActive && (
                <p className="mt-4 font-semibold text-sm md:text-base text-center max-w-[200px] text-gray-700">
                  {product.name}
                </p>
              )}
            </div>
          );
        })}

        {/* Next arrow */}
        <button
          onClick={next}
          className="absolute right-2 md:right-8 top-1/2 -translate-y-1/2 w-10 h-10 rounded-full bg-white/80 shadow flex items-center justify-center text-[#1B5E3B] text-2xl hover:bg-white transition z-10"
          aria-label="Próximo"
        >›</button>
      </div>

      {/* Bullets */}
      <div className="flex justify-center gap-2 mt-8">
        {PRODUCTS.map((_, i) => (
          <button
            key={i}
            onClick={() => { setCurrent(i); resetTimer(); }}
            className="w-2.5 h-2.5 rounded-full transition-colors"
            style={{ backgroundColor: i === current ? activeProduct.color : '#d1d5db' }}
            aria-label={`Produto ${i + 1}`}
          />
        ))}
      </div>

      {/* CTA Button */}
      <div className="flex justify-center mt-8">
        <Link
          to={createPageUrl('Produtos')}
          className="px-8 py-3 bg-[#1B5E3B] text-white rounded-full font-semibold text-base hover:bg-[#0F3A24] transition-colors shadow-md"
        >
          Conheça todos os produtos
        </Link>
      </div>
    </section>
  );
}