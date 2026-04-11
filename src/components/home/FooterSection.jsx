import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';
import { Facebook, Instagram, Phone, Mail } from 'lucide-react';

export default function FooterSection({ get, products }) {
  return (
    <footer className="relative bg-[#0F3A24] text-white overflow-hidden">
      {/* Decorative image */}
      <div className="absolute top-0 right-0 w-48 h-48 opacity-10">
        <img src="https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/e25023e67_img-rodape-inteira.png" alt="" className="w-full h-full object-contain" />
      </div>

      <div className="max-w-7xl mx-auto px-6 py-16 md:py-20">
        <div className="grid md:grid-cols-4 gap-12">
          {/* Logo & text */}
          <div className="md:col-span-1">
            <img src={get('logo')} alt="Feel Good" className="h-14 brightness-200" />
            <p className="mt-6 text-white/60 text-sm leading-relaxed">
              {get('footer_text')}
            </p>
            <div className="flex gap-3 mt-6">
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

          {/* Products */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white/80 mb-4">Produtos</h3>
            <ul className="space-y-2">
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

          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white/80 mb-4">Produtos</h3>
            <ul className="space-y-2">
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

          {/* Help */}
          <div>
            <h3 className="text-sm font-bold uppercase tracking-wider text-white/80 mb-4">Ajuda</h3>
            <ul className="space-y-2">
              <li>
                <a href={`tel:${get('phone', '08007726566').replace(/\D/g, '')}`}
                  className="text-white/50 hover:text-white text-sm transition-colors flex items-center gap-2">
                  <Phone className="w-3 h-3" /> Fale Conosco
                </a>
              </li>
              <li>
                <a href="#sobre" className="text-white/50 hover:text-white text-sm transition-colors">
                  Sobre nós
                </a>
              </li>
              <li>
                <Link to={createPageUrl('FindStore')}
                  className="text-white/50 hover:text-white text-sm transition-colors">
                  Onde Encontrar
                </Link>
              </li>
            </ul>
            <div className="mt-6 space-y-2">
              <a href={`mailto:${get('email')}`}
                className="text-white/50 hover:text-white text-sm transition-colors flex items-center gap-2">
                <Mail className="w-3 h-3" /> {get('email')}
              </a>
              <a href={`tel:${get('phone', '08007726566').replace(/\D/g, '')}`}
                className="text-white/50 hover:text-white text-sm transition-colors flex items-center gap-2">
                <Phone className="w-3 h-3" /> {get('phone')}
              </a>
            </div>
          </div>
        </div>

        <div className="mt-16 pt-8 border-t border-white/10 text-center text-white/30 text-xs">
          Copyright © {new Date().getFullYear()} Todos os direitos reservados
        </div>
      </div>
    </footer>
  );
}