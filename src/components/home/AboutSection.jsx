import React from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';

export default function AboutSection({ get }) {
  return (
    <section id="sobre" className="bg-white py-20 md:py-32 overflow-hidden" aria-labelledby="sobre-title">
      <div className="max-w-7xl mx-auto px-6 md:px-12">
        <div className="grid md:grid-cols-2 gap-8 md:gap-16 items-center">

          {/* Texto esquerda */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2
              id="sobre-title"
              className="font-nunito text-4xl md:text-5xl lg:text-6xl font-extrabold text-[#1B5E3B] leading-tight"
            >
              Uma folha.<br />
              Um propósito.<br />
              Um estilo de vida.
            </h2>

            <p className="mt-6 text-gray-600 text-base leading-relaxed max-w-md">
              {get('about_text', 'Nossa história começa com a tradição do chá. Da camellia sinensis nas montanhas da China ao pioneirismo no Brasil, o chá sempre foi símbolo de equilíbrio e bem-estar. Verde, branco ou vermelho, cada variedade inspira nossas combinações leves e saborosas.')}
            </p>

            <Link
              to="/sobre"
              className="inline-block mt-6 text-[#1B5E3B] font-semibold text-base hover:underline"
            >
              Saiba mais &gt;
            </Link>
          </motion.div>

          {/* Imagem direita */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="flex justify-center"
          >
            <img
              src="https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/f854d6cec_img-home-sobre.png"
              alt="Frutas naturais Feel Good"
              className="w-full max-w-3xl object-contain scale-125"
            />
          </motion.div>

        </div>
      </div>
    </section>
  );
}