import React from 'react';
import { motion } from 'framer-motion';
import FooterSection from '../components/home/FooterSection';
import useSiteContent from '../components/home/useSiteContent';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';

export default function Sobre() {
  const { get } = useSiteContent();

  const { data: products = [] } = useQuery({
    queryKey: ['products'],
    queryFn: () => base44.entities.Product.list(),
  });

  return (
    <div className="bg-white">
      {/* Hero Section */}
      <section className="bg-[#D9E8D2] min-h-[420px] flex items-center">
        <div className="max-w-7xl mx-auto px-8 py-20 grid md:grid-cols-2 gap-12 items-center w-full">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <h1 className="font-playfair text-4xl md:text-5xl font-bold text-[#1B5E3B] mb-6 leading-tight">
              A Leveza do Chá
            </h1>
            <p className="text-xs font-bold tracking-widest uppercase text-[#1B5E3B] mb-5">
              Um estilo de vida leve como uma folha.
            </p>
            <p className="text-gray-700 text-sm leading-relaxed mb-4">
              Grandes histórias nascem do simples. A nossa veio de uma folha.
            </p>
            <p className="text-gray-700 text-sm leading-relaxed mb-4">
              Antes de virar tendência, o chá já era tradição. Extraído das folhas da camellia sinensis, colhidas nas montanhas da China, o chá atravessou milênios como símbolo de equilíbrio, e atravessou o oceano para chegar em nossas mãos.
            </p>
            <p className="text-gray-700 text-sm leading-relaxed">
              Verde, branco ou vermelho, cada chá carrega sua proposta. Mas todos eles oferecem uma única essência: o bem-estar. Afinal, não é beber um líquido, é sobre hidratar um propósito.
            </p>
          </motion.div>

          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="flex justify-center"
          >
            <img
              src="https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/a9efb76af_Designsemnome.png"
              alt="Folhas de chá"
              className="w-full max-w-lg md:max-w-xl object-contain drop-shadow-xl"
            />
          </motion.div>
        </div>
      </section>

      {/* Nosso Caminho */}
      <section className="bg-[#D9E8D2] py-20">
        <div className="max-w-7xl mx-auto px-8 grid md:grid-cols-2 gap-12 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex justify-center"
          >
            <img
              src="https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/21e0595bd_img-02-latas.png"
              alt="Produtos Feel Good"
              className="w-full max-w-xl object-contain drop-shadow-xl"
            />
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-[#1B5E3B] mb-5 leading-tight">
              Nosso Caminho
            </h2>
            <p className="text-xs font-bold tracking-widest uppercase text-[#1B5E3B] mb-5">
              Somos um divisor de águas do chá.<br />Águas geladas!
            </p>
            <p className="text-gray-700 text-sm leading-relaxed mb-4">
              <strong>Mudamos o jeito de beber chá no Brasil:</strong> fomos os primeiros a levar chá verde gelado às prateleiras do país – e os primeiros a refrescar, com leveza, as pequenas pausas na rotina de milhares de pessoas.
            </p>
            <p className="text-gray-700 text-sm leading-relaxed mb-4">
              <strong>Outra grande mudança:</strong> fomos pioneiros na fabricação de chá verde gelado no Brasil, começando com uma latinha e muita vontade de fazer diferente.
            </p>
            <p className="text-gray-700 text-sm leading-relaxed mb-4">
              <strong>Crescemos, inovamos e expandimos:</strong> hoje, já são mais de 6 sabores e diferentes tipos de chá – verde, branco, vermelho – todos com frutas de verdade, zero açúcar, zero calorias e nada de conservantes. Seguimos fiéis, não só aos ingredientes, mas à nossa essência de oferecer leveza sem pesar no corpo ou na rotina. É sobre sentir o momento para, depois, seguir em movimento.
            </p>
            <p className="text-gray-700 text-sm leading-relaxed mb-2">
              E ainda tem muita água pra passar pela nossa história e chegar na sua.
            </p>
            <p className="text-gray-700 text-sm leading-relaxed mb-8">
              Afinal, não seguimos tendências.<br />A gente prefere criar.
            </p>
          </motion.div>
        </div>
        <div className="flex justify-center mt-10">
          <a
            href="/NossosSabores"
            className="inline-block border border-[#1B5E3B] text-[#1B5E3B] text-xs font-bold tracking-widest uppercase px-10 py-4 rounded-full hover:bg-[#1B5E3B] hover:text-white transition-colors"
          >
            Conheça nossos produtos
          </a>
        </div>
      </section>

      <FooterSection get={get} products={products} />
    </div>
  );
}