import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const STORE_LOGOS = [
  { name: 'Muffato', logo: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/95c8d906d_Muffato-Logo-Vectorsvg-.png', site: 'https://www.muffato.com.br' },
  { name: 'GPA', logo: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/87d93964b_GPA_logo_2013svg.png', site: 'https://www.gpabr.com' },
  { name: 'Yamauchi', logo: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/294e2b996_logo-yamauchi-novo.png', site: 'https://www.yamauchi.com.br' },
  { name: 'St. Marche', logo: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/1c4db0b0c_st-marche.png', site: 'https://www.stmarche.com.br' },
  { name: 'Mambo', logo: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/08fd31a10_mambo.png', site: 'https://www.mambo.com.br' },
  { name: 'Carrefour', logo: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/d41a8521e_Designsemnome1.png', site: 'https://www.carrefour.com.br' },
];

export default function FindStoreSection() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent(prev => (prev + 1) % STORE_LOGOS.length);
    }, 5000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section className="py-16 md:py-24 bg-white" id="onde-encontrar" aria-labelledby="find-store-title">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <h2 id="find-store-title" className="text-3xl md:text-5xl text-[#1B5E3B]" style={{ fontFamily: 'Spectral, serif', fontWeight: 800 }}>
            Onde encontrar
          </h2>
          <p className="mt-4 text-gray-500 text-lg">
            <span className="md:hidden">Encontre Feel Good nos<br />melhores mercados do Brasil</span>
            <span className="hidden md:inline">Encontre Feel Good nos melhores mercados do Brasil</span>
          </p>
        </motion.div>

        {/* Mobile: slide automático */}
        <div className="md:hidden relative flex items-center justify-center h-28 mb-8 overflow-hidden">
          <AnimatePresence mode="wait">
            <motion.a
              key={current}
              href={STORE_LOGOS[current].site}
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, x: 60 }}
              animate={{ opacity: 1, x: 0 }}
              exit={{ opacity: 0, x: -60 }}
              transition={{ duration: 0.5 }}
              className="absolute flex items-center justify-center h-24 w-48"
            >
              <img
                src={STORE_LOGOS[current].logo}
                alt={STORE_LOGOS[current].name}
                className="max-h-full max-w-full object-contain"
              />
            </motion.a>
          </AnimatePresence>
          {/* Dots */}
          <div className="absolute bottom-0 left-1/2 -translate-x-1/2 flex gap-2">
            {STORE_LOGOS.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-2 h-2 rounded-full transition-all ${i === current ? 'bg-[#1B5E3B]' : 'bg-gray-300'}`}
              />
            ))}
          </div>
        </div>

        {/* Desktop: grid normal */}
        <div className="hidden md:grid grid-cols-3 lg:grid-cols-6 gap-8 md:gap-6 items-center justify-center mb-12">
          {STORE_LOGOS.map((store, i) => (
            <motion.div
              key={store.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="flex items-center justify-center h-16 md:h-20"
            >
              <a href={store.site} target="_blank" rel="noopener noreferrer" aria-label={`Visitar site ${store.name}`}>
                <img
                  src={store.logo}
                  alt={store.name}
                  className="max-h-full max-w-full object-contain grayscale hover:grayscale-0 transition-all duration-300 hover:scale-110"
                />
              </a>
            </motion.div>
          ))}
        </div>

      </div>
    </section>
  );
}