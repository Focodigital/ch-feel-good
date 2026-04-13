import React from 'react';
import { motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import FooterSection from '../components/home/FooterSection';
import useSiteContent from '../components/home/useSiteContent';

const BADGES = [
  { img: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/23f6b9590_img-01-zero-acucar.png', label: 'Zero Açúcar' },
  { img: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/0c83a0c2d_img-02-baixo-sodio.png', label: 'Baixo em Sódio' },
  { img: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/9cb509d43_img-03-zero-conservante.png', label: 'Zero Conservantes' },
  { img: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/8dade7497_img-04-vitamina-c.png', label: 'Fonte de Vitamina C' },
  { img: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/2ed1c1552_img-05-combinado-de-chas.png', label: 'Combinado de Chás' },
  { img: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/a32ed89fa_img-06-zero-calorias.png', label: 'Zero Calorias' },
  { img: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/3140cb352_img-07-sem-gluten.png', label: 'Sem Glúten' },
];

export default function Produtos() {
  const { get } = useSiteContent();

  const { data: products = [], isLoading } = useQuery({
    queryKey: ['products'],
    queryFn: () => base44.entities.Product.list('order'),
  });

  return (
    <div className="bg-white">
      {/* Intro Section */}
      <section className="bg-white pt-32 pb-16">
        <div className="max-w-7xl mx-auto px-8 grid md:grid-cols-2 gap-16 items-center">
          {/* Text */}
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7 }}
          >
            <h1 className="font-playfair text-4xl md:text-5xl font-bold text-[#1B5E3B] mb-4 leading-tight">
              Nossos Sabores
            </h1>
            <p className="text-xs font-bold tracking-widest uppercase text-[#1B5E3B] mb-1">
              Feel the Truth, Feel the Moment
            </p>
            <p className="text-sm font-semibold text-gray-700 mb-5">
              Leveza de verdade não precisa esconder nada.
            </p>
            <p className="text-gray-600 text-sm leading-relaxed mb-4">
              Nossa fórmula é simples – e transparente. Nada de açúcar, nem conservantes, nem falsas promessas. Tem chá de verdade, frutas de verdade e benefícios de verdade para o seu corpo.
            </p>
            <p className="text-gray-600 text-sm leading-relaxed">
              Nada além de tudo – tudo o que sua saúde agradece.<br />
              <strong>Feel Good. Feel the Moment.</strong>
            </p>
          </motion.div>

          {/* Badges */}
          <motion.div
            initial={{ opacity: 0, x: 30 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.1 }}
            className="grid grid-cols-3 md:grid-cols-4 gap-4 justify-items-center"
          >
            {BADGES.map((badge, i) => (
              <div key={i} className="flex flex-col items-center gap-2">
                <img src={badge.img} alt={badge.label} className="w-28 h-28 object-contain" />
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Products Grid */}
      <section className="bg-white py-16">
        <div className="max-w-7xl mx-auto px-8">
          {isLoading ? (
            <div className="flex justify-center py-20">
              <div className="w-10 h-10 border-4 border-[#1B5E3B]/30 border-t-[#1B5E3B] rounded-full animate-spin" />
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-x-8 gap-y-14">
              {products.map((product, i) => (
                <motion.div
                  key={product.id}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.5, delay: i * 0.08 }}
                >
                  <Link
                    to={createPageUrl('ProductDetail') + `?id=${product.id}`}
                    className="block group text-center"
                  >
                    {/* Card with leaf watermark */}
                    <div className="relative flex items-center justify-center h-64 rounded-2xl overflow-hidden">
                      {/* Leaf watermark */}
                      <div
                        className="absolute inset-0 flex items-center justify-center opacity-20"
                        style={{ color: product.color || '#1B5E3B' }}
                      >
                        <svg viewBox="0 0 200 200" className="w-48 h-48" fill="currentColor">
                          <path d="M100 10 C60 10, 10 50, 10 110 C10 160, 50 190, 100 190 C150 190, 190 160, 190 110 C190 50, 140 10, 100 10Z" opacity="0.4"/>
                          <path d="M100 30 C70 30, 30 65, 30 110 C30 150, 65 175, 100 175 C135 175, 170 150, 170 110 C170 65, 130 30, 100 30Z" opacity="0.3"/>
                        </svg>
                      </div>
                      {product.image_url ? (
                        <img
                          src={product.image_url}
                          alt={product.name}
                          className="relative z-10 h-56 w-full object-contain group-hover:scale-105 transition-transform duration-300"
                        />
                      ) : (
                        <div className="w-24 h-24 bg-[#1B5E3B]/10 rounded-full" />
                      )}
                    </div>
                    {/* Name */}
                    <p className="mt-3 text-base text-gray-700 font-medium group-hover:text-[#1B5E3B] transition-colors">
                      {product.tea_type} {product.flavor}
                    </p>
                  </Link>
                </motion.div>
              ))}
            </div>
          )}
        </div>
      </section>

      <FooterSection get={get} products={products} />
    </div>
  );
}