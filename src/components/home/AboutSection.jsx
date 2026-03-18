import React from 'react';
import { motion } from 'framer-motion';

export default function AboutSection({ get }) {
  return (
    <section id="sobre" className="py-24 md:py-32 bg-white" aria-labelledby="sobre-title">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <h2 id="sobre-title" className="font-playfair text-3xl md:text-5xl lg:text-6xl font-bold text-[#1B5E3B] leading-tight">
            {get('about_title', 'Feel Good. Deliciosamente refrescante.')}
          </h2>
          <div className="mt-2 mx-auto w-20 h-1 bg-gradient-to-r from-[#1B5E3B] to-[#0D9488] rounded-full" />
        </motion.div>

        <motion.p
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.2 }}
          className="mt-10 text-gray-600 text-lg md:text-xl leading-relaxed text-center max-w-5xl mx-auto"
        >
          {get('about_text')}
        </motion.p>

        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8, delay: 0.4 }}
          className="mt-16 flex justify-center"
        >
          <img
            src={get('products_image')}
            alt="Linha completa de produtos Feel Good - chás naturais em diversas opções de sabores"
            className="w-full max-w-4xl"
          />
        </motion.div>
      </div>
    </section>
  );
}