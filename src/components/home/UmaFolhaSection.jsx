import React from 'react';
import { useNavigate } from 'react-router-dom';
import { createPageUrl } from '@/utils';

export default function UmaFolhaSection() {
  const navigate = useNavigate();

  const handleClick = () => {
    // Force instant scroll to top before navigation (overrides CSS smooth behavior)
    document.documentElement.style.scrollBehavior = 'auto';
    window.scrollTo(0, 0);
    navigate(createPageUrl('Sobre'));
    // Restore after a tick
    setTimeout(() => {
      window.scrollTo(0, 0);
      document.documentElement.style.scrollBehavior = '';
    }, 50);
  };

  return (
    <section id="historia" className="relative w-full bg-white">
      <button
        onClick={handleClick}
        className="w-full block cursor-pointer"
        aria-label="Uma folha. Um propósito. Um estilo de vida."
      >
        {/* Mobile image */}
        <img
          src="https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/e72f380ef_img-historia-home-mobile-brasil.png"
          alt="Uma folha. Um propósito. Um estilo de vida."
          className="w-full h-auto block md:hidden hover:opacity-95 transition-opacity"
        />
        {/* Desktop image */}
        <img
          src="https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/eea15995a_FOTO_COM_TEXTP.png?v=2"
          alt="Uma folha. Um propósito. Um estilo de vida."
          className="w-full h-auto hidden md:block hover:opacity-95 transition-opacity"
        />
      </button>
    </section>
  );
}