import React from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { ArrowRight, Clock } from 'lucide-react';

export default function BlogSection({ posts }) {
  const featuredPosts = posts.filter(p => p.is_featured).slice(0, 3);
  const displayPosts = featuredPosts.length > 0 ? featuredPosts : posts.slice(0, 3);

  return (
    <section id="blog" className="py-24 bg-gradient-to-b from-white to-[#F8F6F0]" aria-labelledby="blog-title">
      <div className="max-w-7xl mx-auto px-6">
        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-16"
        >
          <h2 id="blog-title" className="font-playfair text-4xl md:text-5xl font-bold text-[#1B5E3B] mb-4">
            Blog Feel Good
          </h2>
          <div className="w-24 h-1 bg-[#0D9488] mx-auto mb-6" />
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Dicas, receitas e curiosidades sobre o universo dos chás
          </p>
        </motion.div>

        {/* Posts Grid */}
        <ul className="grid md:grid-cols-2 lg:grid-cols-3 gap-8 mb-12 list-none p-0" role="list" aria-label="Posts do blog">
          {displayPosts.map((post, index) => (
            <motion.li
              key={post.id}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: index * 0.1 }}
            >
              <Link
                to={createPageUrl('BlogPost') + `?id=${post.id}`}
                aria-label={`Ler post: ${post.title}${post.reading_time ? `, tempo de leitura: ${post.reading_time} minutos` : ''}`}
              >
                <div className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 h-full flex flex-col">
                  {/* Image */}
                  <div className="relative h-64 overflow-hidden">
                    <img
                      src={post.featured_image || 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=800'}
                      alt={`Imagem de capa: ${post.title}`}
                      className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                    />
                    {post.category && (
                      <div className="absolute top-4 left-4 bg-[#1B5E3B] text-white px-4 py-1.5 rounded-full text-sm font-medium">
                        {post.category}
                      </div>
                    )}
                  </div>

                  {/* Content */}
                  <div className="p-6 flex flex-col flex-1">
                    <div className="flex items-center gap-4 text-sm text-gray-500 mb-3">
                      {post.published_date && (
                        <span>{new Date(post.published_date).toLocaleDateString('pt-BR')}</span>
                      )}
                      {post.reading_time && (
                        <span className="flex items-center gap-1">
                          <Clock className="w-4 h-4" aria-hidden="true" />
                          <span>{post.reading_time} min de leitura</span>
                        </span>
                      )}
                    </div>

                    <h3 className="font-playfair text-xl font-semibold text-[#1B5E3B] mb-3 group-hover:text-[#0D9488] transition-colors line-clamp-2">
                      {post.title}
                    </h3>

                    <p className="text-gray-600 mb-4 line-clamp-3 flex-1">
                      {post.excerpt}
                    </p>

                    <div className="flex items-center text-[#0D9488] font-medium group-hover:gap-3 gap-2 transition-all" aria-hidden="true">
                      Ler mais
                      <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" aria-hidden="true" />
                    </div>
                  </div>
                </div>
              </Link>
            </motion.li>
          ))}
        </ul>

        {/* Ver todos button */}
        {posts.length > 3 && (
          <motion.div
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <Link to={createPageUrl('Blog')}>
              <button className="px-8 py-3 bg-[#1B5E3B] text-white rounded-full font-medium hover:bg-[#0F3A24] transition-colors shadow-lg hover:shadow-xl">
                Ver Todos os Posts
              </button>
            </Link>
          </motion.div>
        )}
      </div>
    </section>
  );
}