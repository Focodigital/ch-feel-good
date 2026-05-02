import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Facebook, Instagram, Phone, Mail } from 'lucide-react';

export default function FooterSection({ get, products, imageBg = 'bg-white' }) {
  return (
    <footer className="relative bg-[#0F3A24] text-white">
      {/* Decorative image */}
      <div className="absolute top-0 right-0 w-48 h-48 opacity-10">
        <img src="https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/d62a6e476_image.png" alt="" className="w-full h-full object-contain" />
      </div>

      {/* Ingredients image — flush above footer, no gap */}
      <div className={`w-full block leading-none ${imageBg}`}>
        <img
          src="https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/7e62596d2_img-rodape-cortada.png"
          alt="Ingredientes naturais Feel Good"
          className="w-full h-auto block"
          style={{ display: 'block', marginBottom: 0 }}
        />
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16 md:py-24">
        <div className="grid md:grid-cols-4 gap-12 mb-16">
          {/* Logo & Description */}
          <div>
            <img src={get('logo') || 'https://chafeelgood.com.br/wp-content/uploads/2025/01/Logo-Feel-Good.png'} alt="Feel Good" className="h-14 mb-6" style={{ filter: 'brightness(0) saturate(100%) invert(72%) sepia(30%) saturate(400%) hue-rotate(90deg) brightness(110%)' }} />
            <p className="text-white/60 text-sm leading-relaxed mb-6">
              Feel Good é mais que uma bebida. É um estado de espírito. Um jeito de tornar a vida mais refrescante e deixar cada momento muito especial.
            </p>
            <div className="flex gap-3">
              <a href={get('facebook_url')} target="_blank" rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors">
                <Facebook className="w-4 h-4" />
              </a>
              <a href={get('instagram_url')} target="_blank" rel="noopener noreferrer"
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors">
                <Instagram className="w-4 h-4" />
              </a>
              <a href={`tel:${get('phone', '08007726566').replace(/\D/g, '')}`}
                className="w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 flex items-center justify-center transition-colors">
                <Phone className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Produtos Column 1 */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white/80 mb-6">Produtos</h3>
            <ul className="space-y-3">
              {products.slice(0, 3).map(p => (
                <li key={p.id}>
                  <Link to={createPageUrl('ProductDetail') + `?id=${p.id}`}
                    className="text-white/50 hover:text-white text-sm transition-colors">
                    {p.tea_type} - {p.flavor}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Produtos Column 2 */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white/80 mb-6">Produtos</h3>
            <ul className="space-y-3">
              {products.slice(3).map(p => (
                <li key={p.id}>
                  <Link to={createPageUrl('ProductDetail') + `?id=${p.id}`}
                    className="text-white/50 hover:text-white text-sm transition-colors">
                    {p.tea_type} - {p.flavor}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Ajuda */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white/80 mb-6">Ajuda</h3>
            <ul className="space-y-3">
              <li>
                <a href={`tel:08007726566`}
                  className="text-white/50 hover:text-white text-sm transition-colors flex items-center gap-2">
                  <Phone className="w-3 h-3" /> Fale Conosco
                </a>
              </li>
              <li>
                <Link to={createPageUrl('Sobre')}
                  className="text-white/50 hover:text-white text-sm transition-colors">
                  Sobre nós
                </Link>
              </li>
              <li>
                <Link to={createPageUrl('Home') + '#onde-encontrar'}
                  className="text-white/50 hover:text-white text-sm transition-colors">
                  Onde Encontrar
                </Link>
              </li>
              <li>
                <a href="mailto:sac@feelgood.com.br"
                  className="text-white/50 hover:text-white text-sm transition-colors flex items-center gap-2">
                  <Mail className="w-3 h-3" /> sac@feelgood.com.br
                </a>
              </li>
              <li>
                <a href="tel:08007726566"
                  className="text-white/50 hover:text-white text-sm transition-colors flex items-center gap-2">
                  <Phone className="w-3 h-3" /> 0800-7726566
                </a>
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 text-center text-white/30 text-xs">
          Copyright © {new Date().getFullYear()} Feel Good. Todos os direitos reservados.
        </div>
      </div>
    </footer>
  );
}