import React from 'react';

const ICONS = [
  { src: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/0194aec67_img-01-zero-acucar.png', label: 'Zero Açúcar' },
  { src: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/994ca029e_img-02-baixo-sodio.png', label: 'Baixíssimo em Sódio' },
  { src: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/7808e44b0_img-03-zero-conservante.png', label: 'Zero Conservantes' },
  { src: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/f8295b82a_img-04-vitamina-c.png', label: 'Fonte de Vitamina C' },
  { src: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/367001017_img-05-combinado-chas.png', label: 'Combinado de Chás' },
  { src: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/00e71f200_img-06-zero-calorias.png', label: 'Zero Calorias' },
  { src: 'https://media.base44.com/images/public/69c3ee41235ee37f37e0e32e/8013eb884_img-07-sem-gluten.png', label: 'Sem Glúten' },
];

export default function FeelTheTruthSection() {
  return (
    <section
      className="w-full py-14 md:py-20 px-6 md:px-12"
      style={{ backgroundColor: '#1B5E3B' }}
      aria-label="Feel The Truth, Feel The Moment"
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-10 md:gap-12">

        {/* Left: Text */}
        <div className="w-full md:w-80 text-white md:pr-4">
          <h2 className="font-nunito font-extrabold leading-tight mb-4" style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)' }}>
            Feel The Truth,<br />Feel The Moment
          </h2>
          <p className="text-white/70 text-sm mb-5 font-medium tracking-wide">
            Leveza de verdade não precisa esconder nada.
          </p>
          <p className="text-white/80 text-sm leading-relaxed mb-4">
            Nossa fórmula é simples – é transparente. Nada de açúcar, nem conservantes, nem falsas promessas. Tem chá de verdade, frutas de verdade e benefícios de verdade para o seu corpo.
          </p>
          <p className="text-white/80 text-sm leading-relaxed">
            Nada além da saúde – tudo o que sua saúde agradece.<br />
            <span className="font-semibold text-white">Feel Good. Feel The Moment.</span>
          </p>
        </div>

        {/* Right: Icons 4+3 grid */}
        <div className="flex-1 flex flex-col items-center gap-4 md:gap-6">
          {/* Row 1: 4 icons */}
          <div className="flex justify-center gap-4 md:gap-8">
            {ICONS.slice(0, 4).map((icon, i) => (
              <div key={i} className="flex flex-col items-center">
                <img
                  src={icon.src}
                  alt={icon.label}
                  className="w-20 h-20 md:w-24 md:h-24 object-contain"
                  draggable={false}
                />
              </div>
            ))}
          </div>
          {/* Row 2: 3 icons */}
          <div className="flex justify-center gap-4 md:gap-8">
            {ICONS.slice(4).map((icon, i) => (
              <div key={i} className="flex flex-col items-center">
                <img
                  src={icon.src}
                  alt={icon.label}
                  className="w-20 h-20 md:w-24 md:h-24 object-contain"
                  draggable={false}
                />
              </div>
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}