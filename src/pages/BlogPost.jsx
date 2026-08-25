import React from 'react';
import 'react-quill/dist/quill.snow.css';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';
import { Link, useParams } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { motion } from 'framer-motion';
import { Clock, Calendar, ArrowLeft, Tag } from 'lucide-react';

import FooterSection from '@/components/home/FooterSection';
import useSiteContent from '@/components/home/useSiteContent';

export default function BlogPost() {
  const { slug } = useParams();
  const urlParams = new URLSearchParams(window.location.search);
  const postId = urlParams.get('id');
  const { get } = useSiteContent();

  const { data: post, isLoading } = useQuery({
    queryKey: ['blog-post', slug || postId],
    queryFn: async () => {
      if (slug) {
        let posts = await base44.entities.BlogPost.filter({ slug });
        if (posts[0]) return posts[0];
        posts = await base44.entities.BlogPost.filter({ id: slug });
        return posts[0];
      }
      if (postId) {
        const posts = await base44.entities.BlogPost.filter({ id: postId });
        return posts[0];
      }
      return null;
    },
    enabled: !!slug || !!postId,
  });

  const { data: relatedPosts = [] } = useQuery({
    queryKey: ['related-posts', post?.category],
    queryFn: () => base44.entities.BlogPost.filter({ category: post.category }, '-published_date', 3),
    enabled: !!post?.category,
  });

  const { data: products = [] } = useQuery({
    queryKey: ['products'],
    queryFn: () => base44.entities.Product.list(),
  });

  if (isLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#1B5E3B]">
        <div className="w-16 h-16 border-4 border-white border-t-transparent rounded-full animate-spin" />
      </div>
    );
  }

  if (!post) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="text-center">
          <h1 className="text-2xl font-bold mb-4">Post não encontrado</h1>
          <Link to={createPageUrl('Blog')}>
            <button className="px-6 py-3 bg-[#1B5E3B] text-white rounded-full">
              Voltar ao Blog
            </button>
          </Link>
        </div>
      </div>
    );
  }

  const otherPosts = relatedPosts.filter(p => p.id !== post.id).slice(0, 2);

  return (
    <div className="min-h-screen bg-white">
      {/* Hero with Image */}
      <section className="relative pt-32 pb-20 bg-gradient-to-br from-[#2D8B5E] via-[#1B5E3B] to-[#0F3A24]">
        <div className="max-w-4xl mx-auto px-6">
          <Link to={createPageUrl('Blog')} className="inline-flex items-center gap-2 text-white/90 hover:text-white mb-8 transition-colors">
            <ArrowLeft className="w-5 h-5" />
            Voltar ao Blog
          </Link>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="space-y-6"
          >
            {post.category && (
              <div className="flex items-center gap-2">
                <Tag className="w-5 h-5 text-white/80" />
                <span className="text-white/90 font-medium">{post.category}</span>
              </div>
            )}

            <h1 className="font-playfair text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight">
              {post.title}
            </h1>

            <div className="flex flex-wrap items-center gap-6 text-white/80">
              {post.published_date && (
                <div className="flex items-center gap-2">
                  <Calendar className="w-5 h-5" />
                  <span>{new Date(post.published_date).toLocaleDateString('pt-BR', { day: '2-digit', month: 'long', year: 'numeric' })}</span>
                </div>
              )}
              {post.reading_time && (
                <div className="flex items-center gap-2">
                  <Clock className="w-5 h-5" />
                  <span>{post.reading_time} min de leitura</span>
                </div>
              )}
            </div>
          </motion.div>
        </div>
      </section>

      {/* Featured Image + Content */}
      <div className="max-w-5xl mx-auto px-6 -mt-10">
        {post.featured_image && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
            className="md:float-left md:mr-8 md:mb-6 md:w-2/5 rounded-2xl overflow-hidden shadow-2xl"
          >
            <img
              src={post.featured_image}
              alt={post.title}
              className="w-full h-auto object-contain"
            />
          </motion.div>
        )}
        <article className="py-8 md:py-16">
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.3 }}
            className="prose prose-lg max-w-none prose-headings:font-playfair prose-headings:text-[#1B5E3B] prose-p:text-gray-700 prose-a:text-[#0D9488] prose-a:no-underline hover:prose-a:underline prose-strong:text-[#1B5E3B] prose-img:rounded-xl prose-img:shadow-lg"
          >
            <div
              className="ql-editor"
              style={{ padding: 0, fontSize: '1.125rem', lineHeight: '1.75', color: '#374151' }}
              dangerouslySetInnerHTML={{ __html: post.content }}
            />
          </motion.div>
        </article>
      </div>

      {/* Related Posts */}
      {otherPosts.length > 0 && (
        <section className="py-16 bg-[#F8F6F0]">
          <div className="max-w-7xl mx-auto px-6">
            <h2 className="font-playfair text-3xl md:text-4xl font-bold text-[#1B5E3B] mb-8 text-center">
              Posts Relacionados
            </h2>

            <div className="grid md:grid-cols-2 gap-8">
              {otherPosts.map((relatedPost) => (
                <Link key={relatedPost.id} to={`/BlogPost/${relatedPost.slug || relatedPost.id}`}>
                  <div className="group bg-white rounded-2xl overflow-hidden shadow-lg hover:shadow-2xl transition-all duration-500 h-full">
                    <div className="relative h-56 overflow-hidden">
                      <img
                        src={relatedPost.featured_image || 'https://images.unsplash.com/photo-1564890369478-c89ca6d9cde9?w=800'}
                        alt={relatedPost.title}
                        className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                      />
                    </div>
                    <div className="p-6">
                      <h3 className="font-playfair text-xl font-semibold text-[#1B5E3B] mb-2 group-hover:text-[#0D9488] transition-colors line-clamp-2">
                        {relatedPost.title}
                      </h3>
                      <p className="text-gray-600 line-clamp-2">{relatedPost.excerpt}</p>
                    </div>
                  </div>
                </Link>
              ))}
            </div>
          </div>
        </section>
      )}

      <FooterSection get={get} products={products} />
    </div>
  );
}