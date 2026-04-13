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
              src="https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/3f2eda649_img-01-folhas.png"
              alt="Folhas de chá"
              className="w-full max-w-sm md:max-w-md object-contain drop-shadow-xl"
            />
          </motion.div>
        </div>
      </section>

      <FooterSection get={get} products={products} />
    </div>
  );
}