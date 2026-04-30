import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';

const logos = [
  { name: "St Marche", url: "https://chafeelgood.com.br/wp-content/uploads/2025/01/st_marche_logo.png" },
  { name: "Yamauchi", url: "https://chafeelgood.com.br/wp-content/uploads/2025/01/yamauchi_logo.png" },
  { name: "Carrefour", url: "https://chafeelgood.com.br/wp-content/uploads/2025/01/carrefour_logo.png" },
  { name: "Mambo", url: "https://chafeelgood.com.br/wp-content/uploads/2025/01/mambo_logo.png" },
  { name: "Giga", url: "https://chafeelgood.com.br/wp-content/uploads/2025/01/giga_logo.png" },
  { name: "GPA", url: "https://chafeelgood.com.br/wp-content/uploads/2025/01/gpa_logo.png" },
  { name: "Muffato", url: "https://chafeelgood.com.br/wp-content/uploads/2025/01/muffato_logo.png" },
];

export default function StoreLogosSection() {
  return (
    <section id="onde-encontrar" className="py-24 md:py-32 bg-[#F8F6F0]" aria-labelledby="lojas-title">
      <div className="max-w-6xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 id="lojas-title" className="font-bold text-[#1B5E3B]" style={{ fontSize: 'clamp(1.8rem, 3vw, 2.8rem)' }}>
            Onde encontrar
          </h2>
          <p className="mt-4 text-gray-500 text-lg">
            Encontre Feel Good nos melhores mercados do Brasil
          </p>
        </motion.div>

        {/* Logo grid */}
        <ul className="grid grid-cols-3 md:grid-cols-7 gap-8 items-center list-none p-0" role="list" aria-label="Lojas parceiras">
          {logos.map((logo, i) => (
            <motion.li
              key={logo.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="flex items-center justify-center grayscale hover:grayscale-0 transition-all duration-300 opacity-70 hover:opacity-100"
            >
              <img src={logo.url} alt={`Logo ${logo.name}`} className="h-10 md:h-14 object-contain" />
            </motion.li>
          ))}
        </ul>

        {/* CTA to find stores */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-16 text-center"
        >
          <Link to={createPageUrl('FindStore')} aria-label="Encontre o ponto de venda mais próximo de você">
            <Button size="lg" className="bg-[#1B5E3B] hover:bg-[#0F3A24] text-white px-10 py-6 text-base rounded-full shadow-lg hover:shadow-xl transition-all">
              <MapPin className="w-5 h-5 mr-2" aria-hidden="true" />
              Encontre o ponto de venda mais próximo
            </Button>
          </Link>
        </motion.div>
      </div>
    </section>
  );
}