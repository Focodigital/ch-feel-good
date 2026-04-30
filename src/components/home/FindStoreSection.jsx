import React from 'react';
import { motion } from 'framer-motion';
import { MapPin } from 'lucide-react';
import { createPageUrl } from '@/utils';

const STORE_LOGOS = [
  { name: 'St. Marche', logo: 'https://chafeelgood.com.br/wp-content/uploads/2025/01/st_marche_logo.png' },
  { name: 'Yamauchi', logo: 'https://chafeelgood.com.br/wp-content/uploads/2025/01/yamauchi_logo.png' },
  { name: 'Carrefour', logo: 'https://chafeelgood.com.br/wp-content/uploads/2025/01/carrefour_logo.png' },
  { name: 'Mambo', logo: 'https://chafeelgood.com.br/wp-content/uploads/2025/01/mambo_logo.png' },
  { name: 'Giga', logo: 'https://chafeelgood.com.br/wp-content/uploads/2025/01/giga_logo.png' },
  { name: 'GPA', logo: 'https://chafeelgood.com.br/wp-content/uploads/2025/01/gpa_logo.png' },
  { name: 'Muffato', logo: 'https://chafeelgood.com.br/wp-content/uploads/2025/01/muffato_logo.png' },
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
          <h2 id="find-store-title" className="font-bold text-[#1B5E3B]" style={{ fontSize: 'clamp(1.8rem, 3vw, 2.8rem)' }}>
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


      </div>
    </section>
  );
}