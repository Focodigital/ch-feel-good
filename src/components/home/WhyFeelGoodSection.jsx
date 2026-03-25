import React from 'react';
import { motion } from 'framer-motion';

const benefits = [
  {
    icon: '0%',
    label: 'Açúcar',
    sub: 'Sem adição de açúcar',
  },
  {
    icon: '0%',
    label: 'Corantes',
    sub: 'Sem corantes artificiais',
  },
  {
    icon: '0%',
    label: 'Conservantes',
    sub: 'Sem conservantes',
  },
  {
    icon: '🌿',
    label: 'Natural',
    sub: 'Ingredientes naturais',
  },
];

export default function WhyFeelGoodSection() {
  return (
    <section className="py-20 md:py-28 bg-[#1B5E3B]" aria-labelledby="why-title">
      <div className="max-w-6xl mx-auto px-6">
        <motion.h2
          id="why-title"
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="font-playfair text-3xl md:text-5xl font-bold text-white text-center mb-14"
        >
          Por que escolher Feel Good?
        </motion.h2>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {benefits.map((item, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
              className="flex flex-col items-center text-center"
            >
              <div className="w-20 h-20 rounded-full bg-white/15 flex items-center justify-center mb-4">
                <span className="text-white font-bold text-2xl">{item.icon}</span>
              </div>
              <p className="text-white font-bold text-lg">{item.label}</p>
              <p className="text-white/70 text-sm mt-1">{item.sub}</p>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}