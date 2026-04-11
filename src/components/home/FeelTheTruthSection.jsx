import React from 'react';

// Placeholder icons — will be replaced with real PNGs
const ICONS = [
  { label: 'Zero Açúcar' },
  { label: 'Natural' },
  { label: 'Zero Caloria' },
  { label: 'Frutas Reais' },
  { label: 'Zero Conservantes' },
  { label: 'Energia' },
];

export default function FeelTheTruthSection() {
  return (
    <section
      className="w-full py-14 md:py-20 px-6 md:px-16"
      style={{ backgroundColor: '#1B5E3B' }}
      aria-label="Feel The Truth, Feel The Moment"
    >
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center gap-12 md:gap-16">

        {/* Left: Text */}
        <div className="flex-1 text-white">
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

        {/* Right: Icons grid */}
        <div className="flex-1 grid grid-cols-3 gap-6 justify-items-center">
          {ICONS.map((icon, i) => (
            <div key={i} className="flex flex-col items-center gap-2">
              <div
                className="w-20 h-20 md:w-24 md:h-24 rounded-full border-2 border-white/40 flex items-center justify-center"
                aria-label={icon.label}
              >
                {/* Icon PNG will go here */}
                <span className="text-white/40 text-xs text-center px-1">{icon.label}</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </section>
  );
}