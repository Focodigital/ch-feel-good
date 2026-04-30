import React, { useState } from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';
import { Link, useSearchParams, useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { motion } from 'framer-motion';
import { ArrowLeft, Leaf } from 'lucide-react';
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';
import useSiteContent from '../components/home/useSiteContent';
import FooterSection from '../components/home/FooterSection';

export default function ProductDetail() {
  const [searchParams] = useSearchParams();
  const productId = searchParams.get('id');
  const navigate = useNavigate();
  const { get } = useSiteContent();

  const { data: product, isLoading } = useQuery({
    queryKey: ['product', productId],
    queryFn: async () => {
      const products = await base44.entities.Product.list();
      return products.find(p => p.id === productId);
    },
    enabled: !!productId,
  });

  const { data: allProducts = [] } = useQuery({
    queryKey: ['products'],
    queryFn: () => base44.entities.Product.list(),
  });

  const otherProducts = allProducts.filter(p => p.id !== productId);

  if (isLoading || !product) {
    return (
      <div className="min-h-screen flex items-center justify-center pt-20">
        <div className="w-12 h-12 border-4 border-[#1B5E3B]/30 border-t-[#1B5E3B] rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div>
      {/* Header band */}
      <div className="bg-[#1B5E3B] pt-28 pb-12">
        <div className="max-w-5xl mx-auto px-6">
          <Link to={createPageUrl('Home') + '#produtos'}
            className="inline-flex items-center gap-2 text-white/70 hover:text-white text-sm transition-colors mb-4">
            <ArrowLeft className="w-4 h-4" /> Voltar aos produtos
          </Link>
          <h1 className="text-white font-bold" style={{ fontSize: 'clamp(1.8rem, 3vw, 2.8rem)' }}>{product.name}</h1>
          <p className="text-white/60 mt-1">Home » {product.name}</p>
        </div>
      </div>

      {/* Product detail */}
      <section className="py-16 md:py-24 bg-white">
        <div className="max-w-6xl mx-auto px-6">
          <div className="grid md:grid-cols-2 gap-12 md:gap-20 items-start">
            {/* Image */}
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
              className="flex justify-center sticky top-28"
            >
              <img
                src={product.image_url}
                alt={product.name}
                className="w-64 md:w-80 drop-shadow-xl"
              />
            </motion.div>

            {/* Info */}
            <motion.div
              initial={{ opacity: 0, x: 30 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.6 }}
            >
              <div className="flex items-center gap-2 text-[#1B5E3B]">
                <Leaf className="w-4 h-4" />
                <span className="text-sm font-semibold uppercase tracking-wider">Feel Good</span>
              </div>
              <h2 className="font-bold text-gray-900 mt-4" style={{ fontSize: 'clamp(1.8rem, 3vw, 2.8rem)' }}>
                {product.name}
              </h2>

              <p className="mt-8 text-gray-600 text-lg leading-relaxed">
                {product.description}
              </p>
              {product.description_secondary && (
                <p className="mt-4 text-gray-600 leading-relaxed">
                  {product.description_secondary}
                </p>
              )}

              {/* Tabs */}
              <Tabs defaultValue="nutrition" className="mt-10">
                <TabsList className="bg-[#F8F6F0]">
                  <TabsTrigger value="nutrition">Tabela nutricional</TabsTrigger>
                  <TabsTrigger value="ingredients">Ingredientes</TabsTrigger>
                </TabsList>
                <TabsContent value="nutrition" className="mt-4">
                  {product.nutrition_image_url ? (
                    <img src={product.nutrition_image_url} alt="Tabela nutricional" className="max-w-xs rounded-lg" />
                  ) : (
                    <p className="text-gray-500">Tabela nutricional não disponível</p>
                  )}
                </TabsContent>
                <TabsContent value="ingredients" className="mt-4">
                  <p className="text-gray-600 leading-relaxed text-sm">
                    {product.ingredients || 'Ingredientes não disponíveis'}
                  </p>
                </TabsContent>
              </Tabs>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Other products */}
      <section className="py-16 bg-[#F8F6F0]">
        <div className="max-w-6xl mx-auto px-6">
          <h3 className="font-bold text-[#1B5E3B] mb-10" style={{ fontSize: 'clamp(1.4rem, 2vw, 2rem)' }}>
            Experimente também
          </h3>
          <div className="grid grid-cols-2 md:grid-cols-5 gap-6">
            {otherProducts.sort((a,b) => (a.order||0) - (b.order||0)).map(p => (
              <div key={p.id} onClick={() => { navigate(`/ProductDetail?id=${p.id}`); window.scrollTo(0,0); }}
                className="group text-center cursor-pointer">
                <div className="bg-white rounded-2xl p-4 shadow-sm hover:shadow-lg transition-all group-hover:-translate-y-1">
                  <img src={p.image_url} alt={p.name} className="w-full h-36 object-contain group-hover:scale-105 transition-transform" />
                </div>
                <p className="mt-3 text-xs font-semibold text-[#1B5E3B] uppercase">{p.tea_type}</p>
                <p className="text-sm font-bold text-gray-800">{p.flavor}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <FooterSection get={get} products={allProducts} />
    </div>
  );
}