import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import FooterSection from '../components/home/FooterSection';
import useSiteContent from '../components/home/useSiteContent';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';

export default function Sobre() {
  const { get } = useSiteContent();

  useEffect(() => {
    document.documentElement.style.scrollBehavior = 'auto';
    window.scrollTo(0, 0);
    const t = setTimeout(() => {
      window.scrollTo(0, 0);
      document.documentElement.style.scrollBehavior = '';
    }, 50);
    return () => clearTimeout(t);
  }, []);

  const { data: products = [] } = useQuery({
    queryKey: ['products'],
    queryFn: () => base44.entities.Product.list(),
  });

  return (
    <div className="bg-white">

      {/* Section 1 — A Leveza do Chá */}
      <section className="bg-[#D9E8D2] pt-32 pb-20">
        <div className="max-w-7xl mx-auto px-8 grid md:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <h1 className="font-spectral text-4xl md:text-5xl font-extrabold text-[#1B5E3B] mb-5 leading-tight">
              A Leveza do Chá
            </h1>
            <p className="text-xs font-bold tracking-widest uppercase text-[#1B5E3B] mb-4">
              O CHÁ NASCEU SIMPLES.
            </p>
            <p className="text-gray-700 text-sm leading-relaxed mb-4">
              Há milhares de anos, na China, ele surgiu de um gesto simples: <strong>folhas, água e tempo</strong>.
            </p>
            <p className="text-gray-700 text-sm leading-relaxed mb-4">
              Nada além do necessário. Enquanto o mundo acelerava, ele continuou sendo uma pausa. Um respiro no meio da rotina. Hoje, no meio de tantos excessos, essa escolha volta a fazer muito sentido.
            </p>
            <p className="text-gray-700 text-sm leading-relaxed font-semibold">
              É daqui que a Feel Good começa.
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
              src="https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/c7bc188e2_FOTO_01.png"
              alt="Mulher fazendo yoga com Feel Good"
              className="w-full max-w-lg object-contain rounded-2xl"
            />
          </motion.div>
        </div>
      </section>

      {/* Section 2 — Nosso Caminho */}
      <section className="bg-[#D9E8D2] py-20">
        <div className="max-w-7xl mx-auto px-8 grid md:grid-cols-2 gap-16 items-center">
          {/* Image */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="flex justify-center"
          >
            <img
              src="https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/5de9cfc10_FOTO_02.png"
              alt="Amigas comemorando com Feel Good"
              className="w-full max-w-xl object-contain rounded-2xl"
            />
          </motion.div>

          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <h2 className="font-spectral text-4xl md:text-5xl font-extrabold text-[#1B5E3B] mb-5 leading-tight">
              Nosso Caminho
            </h2>
            <p className="text-xs font-bold tracking-widest uppercase text-[#1B5E3B] mb-4">
              A GENTE COMEÇOU COM UMA IDEIA SIMPLES:
            </p>
            <p className="text-gray-700 text-sm leading-relaxed mb-4">
              fazer uma bebida mais leve, mais natural e sem excesso.
            </p>
            <p className="text-gray-700 text-sm leading-relaxed mb-4">
              Fomos os primeiros a trazer o chá verde gelado para o Brasil. Hoje, são diferentes tipos de chá com sabores autênticos, <strong>zero açúcar, zero calorias e nada de conservantes</strong>.
            </p>
            <p className="text-gray-700 text-sm leading-relaxed mb-8">
              Uma escolha leve, que cabe na rotina e faz bem pra você.
            </p>
            <a
              href="/Produtos"
              className="inline-block border border-[#1B5E3B] text-[#1B5E3B] text-xs font-bold tracking-widest uppercase px-10 py-4 rounded-full hover:bg-[#1B5E3B] hover:text-white transition-colors"
            >
              Conheça nossos produtos
            </a>
          </motion.div>
        </div>
      </section>

      <FooterSection get={get} products={products} imageBg="bg-[#D9E8D2]" />
    </div>
  );
}