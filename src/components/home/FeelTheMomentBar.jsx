import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const BADGES = [
  { img: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/23f6b9590_img-01-zero-acucar.png', label: 'Zero Açúcar' },
  { img: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/0c83a0c2d_img-02-baixo-sodio.png', label: 'Baixo em Sódio' },
  { img: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/9cb509d43_img-03-zero-conservante.png', label: 'Zero Conservantes' },
  { img: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/3140cb352_img-07-sem-gluten.png', label: 'Sem Glúten' },
  { img: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/a32ed89fa_img-06-zero-calorias.png', label: 'Zero Calorias' },
  { img: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/8dade7497_img-04-vitamina-c.png', label: 'Fonte de Vitamina C' },
];

export default function FeelTheMomentBar() {
  const [current, setCurrent] = useState(0);

  useEffect(() => {
    const timer = setInterval(() => {
      setCurrent(i => (i + 1) % BADGES.length);
    }, 7000);
    return () => clearInterval(timer);
  }, []);

  return (
    <section id="feel-the-moment" className="bg-[#7CB342] py-14 md:py-20">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-spectral text-4xl md:text-5xl font-extrabold text-[#1B5E3B] mb-4"
        >
          Feel The Moment
        </motion.h2>
        <motion.p
          initial={{ opacity: 0, y: 15 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.1 }}
          className="text-[#1B5E3B] text-base md:text-lg mb-10"
        >
          Leveza de verdade não precisa esconder nada. Nossa fórmula é simples e transparente.
        </motion.p>

        {/* Desktop: todos os ícones */}
        <div className="hidden md:flex flex-wrap justify-center gap-10">
          {BADGES.map((badge, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, scale: 0.85 }}
              whileInView={{ opacity: 1, scale: 1 }}
              whileHover={{ scale: 1.18 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.07 }}
              className="flex flex-col items-center cursor-pointer"
            >
              <img src={badge.img} alt={badge.label} className="w-24 h-24 object-contain" />
            </motion.div>
          ))}
        </div>

        {/* Mobile: um ícone por vez */}
        <div className="md:hidden flex flex-col items-center">
          <div className="relative h-40 w-40">
            <AnimatePresence mode="wait">
              <motion.div
                key={current}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.8 }}
                transition={{ duration: 0.5 }}
                className="absolute inset-0 flex flex-col items-center justify-center"
              >
                <img src={BADGES[current].img} alt={BADGES[current].label} className="w-28 h-28 object-contain" />
                <p className="mt-2 text-[#1B5E3B] font-bold text-sm">{BADGES[current].label}</p>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Dots */}
          <div className="flex gap-2 mt-4">
            {BADGES.map((_, i) => (
              <button
                key={i}
                onClick={() => setCurrent(i)}
                className={`w-2 h-2 rounded-full transition-colors ${i === current ? 'bg-[#1B5E3B]' : 'bg-[#1B5E3B]/30'}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}