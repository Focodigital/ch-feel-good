import React from 'react';
import { Link } from 'react-router-dom';
import { createPageUrl } from '@/utils';

export default function UmaFolhaSection() {
  return (
    <section id="historia" className="relative w-full">
      <Link to={createPageUrl('Sobre')}>
        <img
          src="https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/eea15995a_FOTO_COM_TEXTP.png?v=2"
          alt="Uma folha. Um propósito. Um estilo de vida."
          className="w-full h-auto block cursor-pointer hover:opacity-95 transition-opacity"
        />
      </Link>
    </section>
  );
}