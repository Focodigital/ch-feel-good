import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';

export default function UmaFolhaSection() {
  return (
    <section className="relative w-full min-h-[480px] md:min-h-[600px] flex items-center overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-center bg-no-repeat"
        style={{
          backgroundImage: `url('https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/dbf7e9d8c_FOTO_CONSUMO_HOME_HISTORIA.png')`,
        }}
      />
      {/* Light overlay on left for text readability */}
      <div className="absolute inset-0 bg-gradient-to-r from-white/85 via-white/60 to-transparent" />

      {/* Content */}
      <div className="relative z-10 max-w-7xl mx-auto px-8 md:px-16 py-16 w-full">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-md"
        >
          <h2 className="font-playfair font-bold text-[#1B5E3B] text-4xl md:text-5xl leading-tight mb-5">
            Uma folha.<br />
            Um propósito.<br />
            Um estilo de vida.
          </h2>
          <p className="text-gray-600 text-sm md:text-base leading-relaxed mb-6">
            Nossa história começa com a tradição do chá. Da camellia sinensis nas montanhas da China ao pioneirismo no Brasil, o chá sempre foi símbolo de equilíbrio e bem-estar. Verde, branco ou vermelho, cada variedade inspira nossas combinações leves e saborosas.
          </p>
          <Link
            to={createPageUrl('Sobre')}
            className="text-[#1B5E3B] font-semibold text-sm underline underline-offset-4 hover:opacity-70 transition-opacity"
          >
            Saiba mais &gt;
          </Link>
        </motion.div>
      </div>
    </section>
  );
}