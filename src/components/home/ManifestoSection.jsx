import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function ManifestoSection({ get }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });

  // Texto e imagem se movem em direções opostas
  const textY = useTransform(scrollYProgress, [0, 1], ['6%', '-6%']);
  const imageY = useTransform(scrollYProgress, [0, 1], ['-6%', '6%']);

  return (
    <section ref={ref} id="feel-the-moment" className="py-24 md:py-32 bg-white overflow-hidden" aria-labelledby="manifesto-title">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">
          {/* Text content com Parallax */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            style={{ y: textY }}
          >
            <h2 id="manifesto-title" className="font-bold text-[#1B5E3B] leading-tight" style={{ fontSize: 'clamp(1.8rem, 3vw, 2.8rem)' }}>
              {get('manifesto_title_1', 'Feel Good.')}
              <br />
              <span className="text-[#0D9488]">
                {get('manifesto_title_2', 'Feel The Moment.')}
              </span>
            </h2>

            <h3 className="mt-8 text-xl md:text-2xl font-semibold text-gray-800">
              {get('manifesto_subtitle', 'Feel Good não é só uma bebida.')}
            </h3>

            <p className="mt-6 text-gray-600 text-lg leading-relaxed">
              {get('manifesto_text')}
            </p>

            <p className="mt-8 text-lg font-semibold text-[#1B5E3B]">
              {get('manifesto_closing_1', 'Feel Good é sentir-se bem.')}
            </p>
            <p className="mt-2 text-2xl font-bold text-[#0D9488]">
              {get('manifesto_closing_2', 'Feel Good. Feel the moment.')}
            </p>
          </motion.div>

          {/* Image com Parallax oposto */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            style={{ y: imageY }}
            className="flex justify-center"
          >
            <img
              src={get('manifesto_image')}
              alt="Pessoa desfrutando um momento de bem-estar com Feel Good"
              className="w-full max-w-md md:max-w-lg rounded-3xl"
            />
          </motion.div>
        </div>
      </div>
    </section>
  );
}