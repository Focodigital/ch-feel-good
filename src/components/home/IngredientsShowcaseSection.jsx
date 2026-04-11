import React from 'react';
import { motion } from 'framer-motion';

export default function IngredientsShowcaseSection() {
  return (
    <section className="py-16 md:py-24 bg-white" aria-labelledby="ingredients-title">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, scale: 0.95 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="flex justify-center"
        >
          <img
            src="https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/861b7bfaf_img-home-sobre.png"
            alt="Ingredientes naturais Feel Good - frutas e água"
            className="max-w-full h-auto object-contain"
          />
        </motion.div>
      </div>
    </section>
  );
}