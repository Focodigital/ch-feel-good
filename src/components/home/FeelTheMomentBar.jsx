import React from 'react';
import { motion } from 'framer-motion';

const BADGES = [
  { img: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/23f6b9590_img-01-zero-acucar.png', label: 'Zero Açúcar' },
  { img: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/0c83a0c2d_img-02-baixo-sodio.png', label: 'Baixo em Sódio' },
  { img: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/9cb509d43_img-03-zero-conservante.png', label: 'Zero Conservantes' },
  { img: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/3140cb352_img-07-sem-gluten.png', label: 'Sem Glúten' },
  { img: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/a32ed89fa_img-06-zero-calorias.png', label: 'Zero Calorias' },
  { img: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/8dade7497_img-04-vitamina-c.png', label: 'Fonte de Vitamina C' },
];

export default function FeelTheMomentBar() {
  return (
    <section id="feel-the-moment" className="bg-[#7CB342] py-14 md:py-20">
      <div className="max-w-5xl mx-auto px-6 text-center">
        <motion.h2
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="font-bold text-[#1B5E3B] mb-4"
          style={{ fontSize: 'clamp(1.8rem, 3vw, 2.8rem)' }}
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

        <div className="flex flex-wrap justify-center gap-6 md:gap-10">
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
              <img
                src={badge.img}
                alt={badge.label}
                className="w-20 h-20 md:w-24 md:h-24 object-contain"
              />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}