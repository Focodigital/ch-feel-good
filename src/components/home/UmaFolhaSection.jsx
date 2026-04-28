import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';

export default function UmaFolhaSection() {
  return (
    <section className="relative w-full min-h-[420px] md:min-h-[520px] overflow-hidden">
      {/* Background image */}
      <div
        className="absolute inset-0 bg-cover bg-no-repeat"
        style={{
          backgroundImage: `url('https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/94a459b9f_FOTO_CONSUMO_HOME_HISTORIA_V2.png')`,
          backgroundPosition: 'right center',
        }}
      />

      {/* Content */}
      <div className="relative z-10 w-full h-full absolute inset-0 flex items-start">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-xs md:max-w-sm px-8 md:px-16 pt-10 md:pt-14"
        >
          <h2 className="font-playfair font-bold text-[#1B5E3B] text-4xl md:text-5xl leading-tight mb-5">
            Uma folha.<br />
            Um propósito.<br />
            Um estilo de vida.
          </h2>
          <p className="text-black text-sm md:text-base leading-relaxed mb-6">
            Nossa história começa com a tradição do chá. Da camellia sinensis nas montanhas da China ao pioneirismo no Brasil, o chá sempre foi símbolo de equilíbrio e bem-estar. Verde, branco ou vermelho, cada variedade inspira nossas combinações leves e saborosas.
          </p>
          <Link
            to={createPageUrl('Sobre')}
            className="text-[#1B5E3B] font-bold text-sm underline underline-offset-4 hover:opacity-70 transition-opacity"
          >
            Saiba mais &gt;
          </Link>
        </motion.div>
      </div>
    </section>

  );
}