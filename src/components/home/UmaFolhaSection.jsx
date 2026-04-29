import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';

export default function UmaFolhaSection() {
  return (
    <section className="relative w-full overflow-hidden" style={{ height: '420px' }}>
      {/* Background image — cover, face on right side */}
      <div
        className="absolute inset-0"
        style={{
          backgroundImage: `url('https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/94a459b9f_FOTO_CONSUMO_HOME_HISTORIA_V2.png')`,
          backgroundSize: 'cover',
          backgroundPosition: '60% center',
          backgroundRepeat: 'no-repeat',
        }}
      />

      {/* Content — top left, over the sky area */}
      <div className="relative z-10 h-full flex items-start px-8 md:px-16 pt-10 md:pt-14">
        <motion.div
          initial={{ opacity: 0, x: -30 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="max-w-xs"
        >
          <h2 className="font-playfair font-bold text-[#1B5E3B] text-3xl md:text-4xl leading-tight mb-4">
            Uma folha.<br />
            Um propósito.<br />
            Um estilo de vida.
          </h2>
          <p className="text-black text-xs md:text-sm leading-relaxed mb-5">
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