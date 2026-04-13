import React from 'react';
import { motion } from 'framer-motion';
import FooterSection from '../components/home/FooterSection';
import useSiteContent from '../components/home/useSiteContent';
import { useQuery } from '@tanstack/react-query';
import { base44 } from '@/api/base44Client';

const TIMELINE = [
  { year: '2015', title: 'O Começo', text: 'A Feel Good nasceu do amor pelo chá e pela crença de que beber bem é viver bem.' },
  { year: '2018', title: 'Expansão', text: 'Chegamos a mais de 500 pontos de venda em todo o Brasil, levando bem-estar a cada prateleira.' },
  { year: '2021', title: 'Novos Sabores', text: 'Lançamos novas linhas com ingredientes naturais selecionados de todo o mundo.' },
  { year: '2024', title: 'Hoje', text: 'Somos referência em chás premium no Brasil, presentes nos maiores supermercados do país.' },
];

const VALUES = [
  { icon: '🌿', title: 'Natural', text: 'Ingredientes selecionados da natureza, sem aromas artificiais.' },
  { icon: '♻️', title: 'Sustentável', text: 'Embalagens sustentáveis e processos que respeitam o meio ambiente.' },
  { icon: '❤️', title: 'Com Propósito', text: 'Acreditamos que cuidar do corpo é um ato de amor.' },
  { icon: '✨', title: 'Qualidade', text: 'Padrão premium em cada sachê, do campo à sua xícara.' },
];

export default function Sobre() {
  const { get, loading } = useSiteContent();

  const { data: products = [] } = useQuery({
    queryKey: ['products'],
    queryFn: () => base44.entities.Product.list(),
  });

  return (
    <div className="bg-white">
      {/* Hero */}
      <section className="relative h-[60vh] min-h-[400px] flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1556679343-c7306c1976bc?w=1600&q=80"
            alt="Chá Feel Good"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-[#0F3A24]/70" />
        </div>
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="relative text-center text-white px-6"
        >
          <p className="text-sm font-medium tracking-[0.3em] uppercase text-white/70 mb-4">Nossa História</p>
          <h1 className="font-playfair text-5xl md:text-7xl font-bold mb-6">Sobre Nós</h1>
          <p className="text-white/80 text-lg max-w-2xl mx-auto">
            Nascemos do amor pelos chás e pela missão de trazer bem-estar de verdade para o dia a dia dos brasileiros.
          </p>
        </motion.div>
      </section>

      {/* Brand Story */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-7xl mx-auto px-6 grid md:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
          >
            <p className="text-sm font-medium tracking-widest text-[#1B5E3B] uppercase mb-4">Quem somos</p>
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-[#1B5E3B] mb-6 leading-tight">
              Uma marca feita de propósito
            </h2>
            <p className="text-gray-600 text-lg leading-relaxed mb-4">
              A Feel Good acredita que cada xícara de chá é um momento especial — um ritual de autocuidado, desaceleração e conexão com o que realmente importa.
            </p>
            <p className="text-gray-600 leading-relaxed">
              Selecionamos os melhores ingredientes naturais para criar blends únicos que fazem bem ao corpo e à alma. Sem corantes, sem aromas artificiais: só o que a natureza tem de melhor.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative"
          >
            <img
              src="https://images.unsplash.com/photo-1544787219-7f47ccb76574?w=800&q=80"
              alt="Ingredientes naturais"
              className="w-full h-96 object-cover rounded-2xl shadow-xl"
            />
            <div className="absolute -bottom-6 -left-6 bg-[#1B5E3B] text-white rounded-2xl px-8 py-6 shadow-xl">
              <p className="text-4xl font-bold">+10</p>
              <p className="text-sm text-white/70">anos de história</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Values */}
      <section className="py-20 bg-[#F8F6F0]">
        <div className="max-w-7xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-14"
          >
            <p className="text-sm font-medium tracking-widest text-[#1B5E3B] uppercase mb-3">Nossos Valores</p>
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-[#1B5E3B]">O que nos move</h2>
          </motion.div>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {VALUES.map((v, i) => (
              <motion.div
                key={v.title}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className="bg-white rounded-2xl p-8 text-center shadow-sm"
              >
                <div className="text-4xl mb-4">{v.icon}</div>
                <h3 className="font-bold text-[#1B5E3B] text-lg mb-2">{v.title}</h3>
                <p className="text-gray-500 text-sm leading-relaxed">{v.text}</p>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 md:py-28 bg-white">
        <div className="max-w-4xl mx-auto px-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center mb-16"
          >
            <p className="text-sm font-medium tracking-widest text-[#1B5E3B] uppercase mb-3">Trajetória</p>
            <h2 className="font-playfair text-4xl md:text-5xl font-bold text-[#1B5E3B]">Nossa jornada</h2>
          </motion.div>
          <div className="relative">
            <div className="absolute left-1/2 transform -translate-x-px w-0.5 h-full bg-[#1B5E3B]/20" />
            {TIMELINE.map((item, i) => (
              <motion.div
                key={item.year}
                initial={{ opacity: 0, x: i % 2 === 0 ? -40 : 40 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.1 }}
                className={`relative flex items-center mb-12 ${i % 2 === 0 ? 'flex-row' : 'flex-row-reverse'}`}
              >
                <div className={`w-5/12 ${i % 2 === 0 ? 'text-right pr-10' : 'text-left pl-10'}`}>
                  <p className="font-bold text-[#1B5E3B] text-2xl mb-1">{item.year}</p>
                  <h3 className="font-bold text-gray-800 text-lg mb-2">{item.title}</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">{item.text}</p>
                </div>
                <div className="absolute left-1/2 transform -translate-x-1/2 w-5 h-5 bg-[#1B5E3B] rounded-full border-4 border-white shadow" />
                <div className="w-5/12" />
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* CTA */}
      <section className="py-20 bg-[#1B5E3B] text-white text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="font-playfair text-4xl md:text-5xl font-bold mb-6">Sinta a diferença Feel Good</h2>
          <p className="text-white/70 text-lg mb-8 max-w-xl mx-auto">
            Encontre nossos chás nos melhores supermercados do Brasil.
          </p>
          <a
            href="/FindStore"
            className="inline-block px-10 py-4 bg-white text-[#1B5E3B] font-bold rounded-full hover:bg-white/90 transition-colors text-sm"
          >
            Onde Encontrar
          </a>
        </motion.div>
      </section>

      <FooterSection get={get} products={products} />
    </div>
  );
}