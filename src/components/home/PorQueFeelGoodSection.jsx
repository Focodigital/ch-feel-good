import React from 'react';

export default function PorQueFeelGoodSection() {
  return (
    <section className="w-full bg-white py-12 md:py-16 px-4" aria-label="Por que escolher Feel Good?">
      <h2
        className="text-center font-nunito font-extrabold text-[#1B5E3B] mb-8 md:mb-12"
        style={{ fontSize: 'clamp(1.8rem, 3vw, 2.8rem)' }}
      >
        Por que escolher Feel Good?
      </h2>
      <div className="flex justify-center">
        <img
          src="https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/557553ae1_img-completa.png"
          alt="Por que escolher Feel Good - infográfico"
          className="w-full max-w-3xl object-contain"
          draggable={false}
        />
      </div>
    </section>
  );
}