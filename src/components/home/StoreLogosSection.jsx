import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { MapPin } from 'lucide-react';
import { Button } from '@/components/ui/button';

const logos = [
  { name: "Muffato", url: "https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/04dc90968_image.png", site: "https://www.muffato.com.br" },
  { name: "GPA", url: "https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/87d93964b_GPA_logo_2013svg.png", site: "https://www.gpabr.com" },
  { name: "Yamauchi", url: "https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/294e2b996_logo-yamauchi-novo.png", site: "https://www.yamauchi.com.br" },
  { name: "St Marche", url: "https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/1c4db0b0c_st-marche.png", site: "https://www.stmarche.com.br" },
  { name: "Mambo", url: "https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/08fd31a10_mambo.png", site: "https://www.mambo.com.br" },
  { name: "Carrefour", url: "https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/8262b1820_carrefour-logo-01-01.jpg", site: "https://www.carrefour.com.br" },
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
          <h2 id="lojas-title" className="font-playfair text-3xl md:text-5xl font-bold text-[#1B5E3B]">
            Onde encontrar
          </h2>
          <p className="mt-4 text-gray-500 text-lg">
            Encontre Feel Good nos melhores mercados do Brasil
          </p>
        </motion.div>

        {/* Logo grid */}
        <ul className="grid grid-cols-3 md:grid-cols-6 gap-8 items-center list-none p-0" role="list" aria-label="Lojas parceiras">
          {logos.map((logo, i) => (
            <motion.li
              key={logo.name}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.05 }}
              className="flex items-center justify-center"
            >
              <a href={logo.site} target="_blank" rel="noopener noreferrer" aria-label={`Visitar site ${logo.name}`}
                className="grayscale hover:grayscale-0 transition-all duration-300 opacity-70 hover:opacity-100 hover:scale-110">
                <img src={logo.url} alt={`Logo ${logo.name}`} className="h-10 md:h-14 object-contain" />
              </a>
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