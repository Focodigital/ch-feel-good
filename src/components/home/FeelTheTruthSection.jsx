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

function SpinningIcon({ src, label }) {
  return (
    <div className="flex flex-col items-center gap-2 group">
      <div className="relative w-24 h-24 md:w-28 md:h-28">
        <img
          src={src}
          alt={label}
          className="w-full h-full object-contain"
          style={{ animation: 'spin-slow 8s linear infinite' }}
          draggable={false}
        />
      </div>
    </div>
  );
}

export default function FeelTheTruthSection() {
  return (
    <section
      className="w-full py-14 md:py-20 px-6 md:px-16"
      style={{ backgroundColor: '#1B5E3B' }}
      aria-label="Feel The Truth, Feel The Moment"
    >
      <style>{`
        @keyframes spin-slow {
          from { transform: rotate(0deg); }
          to { transform: rotate(360deg); }
        }
      `}</style>

      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12 md:gap-16">

        {/* Left: Text */}
        <div className="flex-shrink-0 md:w-72 text-white">
          <h2 className="font-nunito font-extrabold leading-tight mb-4" style={{ fontSize: 'clamp(2rem, 3.5vw, 3rem)' }}>
            Feel The Truth,<br />Feel The Moment
          </h2>
          <p className="text-white/70 text-sm mb-6 font-medium tracking-wide">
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
        <div className="flex-1 flex flex-col items-center gap-6">
          {/* Row 1: 4 icons */}
          <div className="flex justify-center gap-6 md:gap-10 flex-wrap">
            {ICONS.slice(0, 4).map((icon, i) => (
              <SpinningIcon key={i} {...icon} />
            ))}
          </div>
          {/* Row 2: 3 icons */}
          <div className="flex justify-center gap-6 md:gap-10 flex-wrap">
            {ICONS.slice(4).map((icon, i) => (
              <SpinningIcon key={i} {...icon} />
            ))}
          </div>
        </div>

      </div>
    </section>
  );
}