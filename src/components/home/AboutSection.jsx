import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function AboutSection({ get }) {
  return (
    <section id="sobre" className="bg-white overflow-hidden" aria-labelledby="sobre-title">
      <div className="max-w-7xl mx-auto px-6 md:px-12 py-12 md:py-16">
        <div className="grid md:grid-cols-2 gap-0 items-center">

          {/* Texto esquerda */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="pr-0 md:pr-8"
          >
            <h2
              id="sobre-title"
              className="font-nunito font-extrabold text-[#1B5E3B] leading-tight"
              style={{ fontSize: 'clamp(2.2rem, 4vw, 3.5rem)' }}
            >
              Uma folha.<br />
              Um propósito.<br />
              Um estilo de vida.
            </h2>

            <p className="mt-5 text-gray-600 text-sm md:text-base leading-relaxed max-w-sm">
              {get('about_text', 'Nossa história começa com a tradição do chá. Da camellia sinensis nas montanhas da China ao pioneirismo no Brasil, o chá sempre foi símbolo de equilíbrio e bem-estar. Verde, branco ou vermelho, cada variedade inspira nossas combinações leves e saborosas.')}
            </p>

            <Link
              to="/sobre"
              className="inline-block mt-5 text-[#1B5E3B] font-semibold text-sm underline hover:opacity-70 transition-opacity"
            >
              Saiba mais &gt;
            </Link>
          </motion.div>

          {/* Imagem direita */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="flex justify-center md:justify-end -mr-6 md:-mr-12"
          >
            <img
              src="https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/f854d6cec_img-home-sobre.png"
              alt="Frutas naturais Feel Good"
              className="w-full max-w-none object-contain"
              style={{ width: '110%' }}
            />
          </motion.div>

        </div>
      </div>
    </section>
  );
}