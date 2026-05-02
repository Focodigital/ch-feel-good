import React from 'react';
import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { createPageUrl } from '@/utils';

const STORE_LOGOS = [
  { name: 'Muffato', logo: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/95c8d906d_Muffato-Logo-Vectorsvg-.png', site: 'https://www.muffato.com.br' },
  { name: 'GPA', logo: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/87d93964b_GPA_logo_2013svg.png', site: 'https://www.gpabr.com' },
  { name: 'Yamauchi', logo: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/294e2b996_logo-yamauchi-novo.png', site: 'https://www.yamauchi.com.br' },
  { name: 'St. Marche', logo: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/1c4db0b0c_st-marche.png', site: 'https://www.stmarche.com.br' },
  { name: 'Mambo', logo: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/08fd31a10_mambo.png', site: 'https://www.mambo.com.br' },
  { name: 'Carrefour', logo: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/8262b1820_carrefour-logo-01-01.jpg', site: 'https://www.carrefour.com.br' },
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
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-8 md:gap-6 items-center justify-center mb-12">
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