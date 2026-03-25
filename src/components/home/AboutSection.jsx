import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function AboutSection({ get }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });

  const imageY = useTransform(scrollYProgress, [0, 1], ['6%', '-6%']);
  const textY = useTransform(scrollYProgress, [0, 1], ['3%', '-3%']);

  return (
    <section ref={ref} id="sobre" className="py-24 md:py-32 bg-white overflow-hidden" aria-labelledby="sobre-title">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-center">

          {/* Imagem da folha / produto */}
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            style={{ y: imageY }}
            className="flex justify-center order-2 md:order-1"
          >
            <img
              src={get('about_image', 'https://chafeelgood.com.br/wp-content/uploads/2025/01/folha-cha.png')}
              alt="Folha de chá natural Feel Good"
              className="w-full max-w-md object-contain drop-shadow-2xl"
            />
          </motion.div>

          {/* Texto */}
          <motion.div
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.15 }}
            style={{ y: textY }}
            className="order-1 md:order-2"
          >
            <h2 id="sobre-title" className="font-playfair text-3xl md:text-5xl lg:text-6xl font-bold text-[#1B5E3B] leading-tight">
              {get('about_title', 'Uma folha. Um propósito. Um estilo de vida.')}
            </h2>
            <div className="mt-4 w-16 h-1 bg-[#1B5E3B] rounded-full" />
            <p className="mt-8 text-gray-600 text-lg leading-relaxed">
              {get('about_text', 'Feel Good nasceu do amor pela natureza e pelo bem-estar. Cada garrafa carrega o melhor das plantas, sem aditivos artificiais, para você sentir a diferença em cada gole.')}
            </p>
            <p className="mt-4 text-gray-600 text-lg leading-relaxed">
              {get('about_text_2', 'Porque cuidar de você começa com escolhas simples e genuínas.')}
            </p>
          </motion.div>
        </div>
      </div>
    </section>
  );
}