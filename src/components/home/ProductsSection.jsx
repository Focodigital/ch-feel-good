import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';

export default function ProductsSection({ get, products }) {
  return (
    <section id="produtos" className="py-24 md:py-32 bg-[#F8F6F0]">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <h2 className="font-playfair text-3xl md:text-5xl font-bold text-[#1B5E3B]">
            {get('products_title', 'Um Feel Good para cada momento.')}
          </h2>
          <p className="mt-6 text-gray-600 text-lg max-w-2xl mx-auto">
            {get('products_text')}
          </p>
        </motion.div>

        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-6 md:gap-8">
          {products.sort((a, b) => (a.order || 0) - (b.order || 0)).map((product, i) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: i * 0.1 }}
            >
              <Link
                to={createPageUrl('ProductDetail') + `?id=${product.id}`}
                className="group block text-center"
              >
                <div className="relative bg-white rounded-2xl p-4 md:p-6 shadow-sm hover:shadow-xl transition-all duration-500 group-hover:-translate-y-2">
                  <div className="overflow-hidden">
                    <img
                      src={product.image_url}
                      alt={product.name}
                      className="w-full h-40 md:h-56 object-contain transition-transform duration-500 group-hover:scale-110"
                    />
                  </div>
                </div>
                <div className="mt-4">
                  <p className="text-xs md:text-sm font-semibold text-[#1B5E3B] uppercase tracking-wider">
                    {product.tea_type}
                  </p>
                  <p className="text-sm md:text-base font-bold text-gray-800 mt-1">
                    {product.flavor}
                  </p>
                </div>
              </Link>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}