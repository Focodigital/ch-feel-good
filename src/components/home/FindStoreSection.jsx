import React from 'react';
import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { createPageUrl } from '@/utils';

const STORE_LOGOS = [
  { name: 'St. Marche', logo: 'https://chafeelgood.com.br/wp-content/uploads/2025/01/st-marche-1.png' },
  { name: 'SYM', logo: 'https://chafeelgood.com.br/wp-content/uploads/2025/01/sym-1.png' },
  { name: 'Carrefour', logo: 'https://chafeelgood.com.br/wp-content/uploads/2025/01/carrefour-1.png' },
  { name: 'Mambo', logo: 'https://chafeelgood.com.br/wp-content/uploads/2025/01/mambo-1.png' },
  { name: 'Pão de Açúcar', logo: 'https://chafeelgood.com.br/wp-content/uploads/2025/01/pao-acucar-1.png' },
  { name: 'GPA', logo: 'https://chafeelgood.com.br/wp-content/uploads/2025/01/gpa-1.png' },
  { name: 'Murrato', logo: 'https://chafeelgood.com.br/wp-content/uploads/2025/01/murrato-1.png' },
];

export default function FindStoreSection() {
  return (
    <section className="py-16 md:py-24 bg-[#F8F6F0]" id="onde-encontrar" aria-labelledby="find-store-title">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <h2 id="find-store-title" className="font-playfair text-3xl md:text-5xl font-bold text-[#1B5E3B]">
            Onde encontrar
          </h2>
          <p className="mt-4 text-gray-500 text-lg">
            Encontre Feel Good nos melhores mercados do Brasil
          </p>
        </motion.div>

        {/* Store logos grid */}
        <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-7 gap-8 md:gap-6 items-center justify-center mb-12">
          {STORE_LOGOS.map((store, i) => (
            <motion.div
              key={store.name}
              initial={{ opacity: 0, scale: 0.9 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.05 }}
              className="flex items-center justify-center h-16 md:h-20"
            >
              <img
                src={store.logo}
                alt={store.name}
                className="max-h-full max-w-full object-contain grayscale hover:grayscale-0 transition-all duration-300"
              />
            </motion.div>
          ))}
        </div>

        {/* CTA Button */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="flex justify-center"
        >
          <a
            href={createPageUrl('FindStore')}
            className="inline-flex items-center gap-2 px-8 py-3 bg-[#1B5E3B] text-white rounded-full font-medium hover:bg-[#0F3A24] transition-colors shadow-lg"
          >
            <MapPin className="w-5 h-5" />
            Encontre o ponto de venda mais próximo
          </a>
        </motion.div>
      </div>
    </section>
  );
}