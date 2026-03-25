import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { ArrowRight } from 'lucide-react';

function ScrollRevealTitle({ text }) {
  const ref = useRef(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ['start 0.9', 'start 0.2'] });

  const words = text.split(' ');

  return (
    <h2 ref={ref} id="produtos-title" className="font-playfair text-3xl md:text-5xl font-bold text-[#1B5E3B] flex flex-wrap justify-center gap-x-3">
      {words.map((word, wi) => {
        const start = wi / words.length;
        const end = (wi + 1) / words.length;
        return (
          <WordReveal key={wi} word={word} scrollYProgress={scrollYProgress} start={start} end={end} />
        );
      })}
    </h2>
  );
}

function WordReveal({ word, scrollYProgress, start, end }) {
  const opacity = useTransform(scrollYProgress, [start, end], [0.1, 1]);
  const y = useTransform(scrollYProgress, [start, end], [20, 0]);

  return (
    <motion.span style={{ opacity, y }} className="inline-block">
      {word}
    </motion.span>
  );
}

export default function ProductsSection({ get, products }) {
  return (
    <section id="produtos" className="py-24 md:py-32 bg-[#F8F6F0] overflow-hidden" aria-labelledby="produtos-title">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 id="produtos-title" className="font-playfair text-3xl md:text-5xl font-bold text-[#1B5E3B]">
            {get('products_title', 'Um Feel Good para cada momento.')}
          </h2>
          <p className="mt-6 text-gray-600 text-lg max-w-2xl mx-auto">
            {get('products_text')}
          </p>
        </motion.div>

        <ul className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 md:gap-8 list-none p-0" role="list" aria-label="Lista de produtos Feel Good">
          {products.sort((a, b) => (a.order || 0) - (b.order || 0)).map((product, i) => (
            <motion.li
              key={product.id}
              initial={{ opacity: 0, y: 40 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: i * 0.1 }}
            >
              <Link
                to={createPageUrl('ProductDetail') + `?id=${product.id}`}
                className="group block text-center focus:outline-none focus-visible:ring-4 focus-visible:ring-[#1B5E3B] focus-visible:ring-offset-2 rounded-2xl"
                aria-label={`Ver detalhes de ${product.name} - ${product.tea_type}, sabor ${product.flavor}`}
              >
                {/* Card */}
                <div className="relative bg-white rounded-2xl p-4 md:p-6 shadow-sm overflow-hidden transition-all duration-500 group-hover:-translate-y-4 group-hover:shadow-2xl">
                  {/* Color glow bg */}
                  <div
                    className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-500"
                    aria-hidden="true"
                    style={{
                      background: product.color
                        ? `radial-gradient(ellipse at 50% 80%, ${product.color}30 0%, transparent 70%)`
                        : 'radial-gradient(ellipse at 50% 80%, #1B5E3B20 0%, transparent 70%)',
                    }}
                  />

                  {/* Product image */}
                  <div className="relative overflow-visible">
                    <motion.img
                      src={product.image_url}
                      alt={`${product.name} - ${product.tea_type} sabor ${product.flavor}`}
                      className="w-full h-40 md:h-56 object-contain relative z-10"
                      whileHover={{ scale: 1.12, y: -8 }}
                      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
                    />
                  </div>

                  {/* Hover arrow */}
                  <div
                    className="absolute bottom-3 right-3 opacity-0 group-hover:opacity-100 transition-all duration-300 translate-x-2 group-hover:translate-x-0"
                    aria-hidden="true"
                  >
                    <div
                      className="w-7 h-7 rounded-full flex items-center justify-center"
                      style={{ backgroundColor: product.color || '#1B5E3B' }}
                    >
                      <ArrowRight className="w-3.5 h-3.5 text-white" />
                    </div>
                  </div>
                </div>

                {/* Labels */}
                <div className="mt-4">
                  <p className="text-xs md:text-sm font-semibold text-[#1B5E3B] uppercase tracking-wider">
                    {product.tea_type}
                  </p>
                  <p className="text-sm md:text-base font-bold text-gray-800 mt-1">
                    {product.flavor}
                  </p>
                </div>
              </Link>
            </motion.li>
          ))}
        </ul>
      </div>
    </section>
  );
}