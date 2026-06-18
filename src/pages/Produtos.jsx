import React from 'react';
import { motion } from 'framer-motion';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import FooterSection from '../components/home/FooterSection';
import useSiteContent from '../components/home/useSiteContent';



export default function Produtos() {
  const { get } = useSiteContent();

  const { data: products = [], isLoading } = useQuery({
    queryKey: ['products'],
    queryFn: () => base44.entities.Product.list('order'),
  });

  return (
    <div className="bg-white">
      {/* Products Grid */}
      <section className="bg-white pt-32 py-16">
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
                    {/* Card */}
                    <div className="relative flex items-center justify-center h-80 rounded-2xl overflow-hidden">
                      {product.image_url ? (
                        <img
                          src={product.image_url}
                          alt={product.name}
                          className="relative z-10 h-72 w-full object-contain group-hover:scale-105 transition-transform duration-300"
                        />
                      ) : (
                        <div className="w-24 h-24 bg-[#1B5E3B]/10 rounded-full" />
                      )}
                    </div>
                    <div className="mt-3 flex items-center justify-center">
                      <p className="text-base text-gray-700 font-medium">
                        {product.tea_type} {product.flavor}
                      </p>
                    </div>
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