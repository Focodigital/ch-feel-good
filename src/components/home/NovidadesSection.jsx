import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { base44 } from '@/api/base44Client';
import { ArrowRight } from 'lucide-react';

export default function NovidadesSection() {
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function fetchPosts() {
      try {
        const data = await base44.entities.BlogPost.list('-published_date', 8);
        const filtered = (data || []).filter(post => post.title !== 'Por que feel good?');
        setPosts(filtered);
      } catch (error) {
        console.error('Erro ao buscar posts:', error);
      } finally {
        setLoading(false);
      }
    }
    fetchPosts();
  }, []);

  return (
    <section className="py-20 md:py-28" style={{ backgroundColor: '#E8F4A0' }} aria-labelledby="novidades-title">
      <div className="max-w-7xl mx-auto px-6">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
          className="text-center mb-12"
        >
          <h2 id="novidades-title" className="font-bold text-[#1B5E3B]" style={{ fontSize: 'clamp(1.8rem, 3vw, 2.8rem)' }}>
            Novidades
          </h2>
          <p className="mt-4 text-gray-500 text-lg">
            Acompanhe o mundo Feel Good
          </p>
        </motion.div>

        <div className="grid grid-cols-2 lg:grid-cols-4 gap-3 md:gap-5 auto-rows-[150px] md:auto-rows-[220px]">
          {posts.map((post, i) => {
            let mosaicClass = '';
            if (i === 0) mosaicClass = 'md:col-span-2 md:row-span-2';
            if (i === 1) mosaicClass = 'md:col-span-1 md:row-span-2';
            if (i === 2) mosaicClass = 'md:col-span-1 md:row-span-2';
            if (i === 3) mosaicClass = 'md:col-span-2';
            if (i === 6) mosaicClass = 'md:col-span-2';
            if (i === 7) mosaicClass = 'md:col-span-2';
            return (
              <motion.a
                key={post.id}
                href={`/BlogPost?id=${post.id}`}
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: i * 0.07 }}
                className={`relative group overflow-hidden rounded-3xl cursor-pointer shadow-lg hover:shadow-xl transition-shadow ${mosaicClass}`}
              >
                <img
                  src={post.featured_image}
                  alt={post.title}
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                />
                <div className="absolute inset-0 bg-gradient-to-b from-black/30 via-black/40 to-black/70 group-hover:from-black/60 group-hover:via-black/70 group-hover:to-black/90 transition-all duration-300 flex flex-col items-center justify-center">
                  <h3 className="text-white font-bold text-center px-4 text-sm md:text-base leading-tight">{post.title}</h3>
                  <ArrowRight className="w-5 h-5 md:w-6 md:h-6 text-white mt-2" />
                </div>
              </motion.a>
            );
          })}
          </div>

          <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.3 }}
          className="mt-10 text-center"
          >
          <a
           href="/Blog"
           className="inline-flex items-center gap-2 px-8 py-3 bg-[#1B5E3B] text-white rounded-full font-medium hover:bg-[#0F3A24] transition-colors shadow-lg"
          >
           Ver Todos os Posts
           <ArrowRight className="w-5 h-5" />
          </a>
          </motion.div>
          </div>
          </section>
  );
}