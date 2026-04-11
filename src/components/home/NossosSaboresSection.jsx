import React, { useState } from 'react';
import { createPageUrl } from '@/utils';

export default function NossosSaboresSection({ products }) {
  const [current, setCurrent] = useState(0);

  const sorted = [...products].sort((a, b) => (a.order ?? 99) - (b.order ?? 99));
  if (!sorted.length) return null;

  const prev = () => setCurrent(i => Math.max(0, i - 1));
  const next = () => setCurrent(i => Math.min(sorted.length - 1, i + 1));

  // Show 3 products centered on current (prev, current, next)
  const getVisible = () => {
    const indices = [];
    if (current > 0) indices.push(current - 1);
    indices.push(current);
    if (current < sorted.length - 1) indices.push(current + 1);
    return indices;
  };

  const visible = getVisible();
  const activeProduct = sorted[current];
  const bgColor = activeProduct.color ? `${activeProduct.color}18` : '#F0F7F2';

  const handleClick = (product) => {
    const url = createPageUrl('ProductDetail') + `?id=${product.id}`;
    window.open(url, '_blank');
  };

  return (
    <section
      className="w-full py-12 md:py-16 transition-colors duration-500"
      style={{ backgroundColor: bgColor }}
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
      <div className="relative flex items-end justify-center gap-4 md:gap-10 px-8 min-h-[220px] md:min-h-[300px]">

        {/* Prev arrow */}
        <button
          onClick={prev}
          disabled={current === 0}
          className="absolute left-2 md:left-8 bottom-1/2 translate-y-1/2 w-10 h-10 rounded-full bg-white/70 shadow flex items-center justify-center text-[#1B5E3B] text-xl hover:bg-white disabled:opacity-20 transition z-10"
          aria-label="Anterior"
        >‹</button>

        {visible.map((idx) => {
          const product = sorted[idx];
          const isActive = idx === current;
          return (
            <div
              key={product.id}
              onClick={() => isActive ? handleClick(product) : setCurrent(idx)}
              className="flex flex-col items-center cursor-pointer transition-all duration-300"
              style={{
                transform: isActive ? 'scale(1)' : 'scale(0.75)',
                opacity: isActive ? 1 : 0.6,
              }}
            >
              <img
                src={product.image_url}
                alt={product.name}
                className="object-contain drop-shadow-lg"
                style={{
                  height: isActive ? '200px' : '140px',
                  maxWidth: isActive ? '260px' : '180px',
                  transition: 'height 0.3s, max-width 0.3s',
                }}
                draggable={false}
              />
              {isActive && (
                <p className="mt-4 text-[#1B5E3B] font-semibold text-sm md:text-base text-center max-w-[200px]">
                  {product.name}
                </p>
              )}
            </div>
          );
        })}

        {/* Next arrow */}
        <button
          onClick={next}
          disabled={current === sorted.length - 1}
          className="absolute right-2 md:right-8 bottom-1/2 translate-y-1/2 w-10 h-10 rounded-full bg-white/70 shadow flex items-center justify-center text-[#1B5E3B] text-xl hover:bg-white disabled:opacity-20 transition z-10"
          aria-label="Próximo"
        >›</button>
      </div>

      {/* Bullets */}
      <div className="flex justify-center gap-2 mt-6">
        {sorted.map((_, i) => (
          <button
            key={i}
            onClick={() => setCurrent(i)}
            className={`w-2.5 h-2.5 rounded-full transition-colors ${i === current ? 'bg-[#1B5E3B]' : 'bg-gray-300'}`}
            aria-label={`Produto ${i + 1}`}
          />
        ))}
      </div>
    </section>
  );
}