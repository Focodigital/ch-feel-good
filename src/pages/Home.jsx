import React from 'react';
import { base44 } from '@/api/base44Client';
import { useQuery } from '@tanstack/react-query';

import useSiteContent from '../components/home/useSiteContent';
import HeroSection from '../components/home/HeroSection';
import AboutSection from '../components/home/AboutSection';
import NovidadesSection from '../components/home/NovidadesSection';
import VideoHeroFullWidth from '../components/home/VideoHeroFullWidth';
import FindStoreSection from '../components/home/FindStoreSection';
import ManifestoSection from '../components/home/ManifestoSection';
import StoreLogosSection from '../components/home/StoreLogosSection';
import FooterSection from '../components/home/FooterSection';
import TimelineSection2 from '../components/home/TimelineSection2';
import NossosSaboresSection from '../components/home/NossosSaboresSection';
import PorQueFeelGoodSection from '../components/home/PorQueFeelGoodSection';
import IngredientsShowcaseSection from '../components/home/IngredientsShowcaseSection';
import FeelTheMomentBar from '../components/home/FeelTheMomentBar';
import UmaFolhaSection from '../components/home/UmaFolhaSection';
import TimelineImagesSection from '../components/home/TimelineImagesSection';

export default function Home() {
  const { get, loading: contentLoading } = useSiteContent();

  const { data: products = [] } = useQuery({
    queryKey: ['products'],
    queryFn: () => base44.entities.Product.list(),
  });

  const { data: blogPosts = [] } = useQuery({
    queryKey: ['blog-posts-home'],
    queryFn: () => base44.entities.BlogPost.list('-published_date', 6),
  });

  if (contentLoading) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-[#1B5E3B]">
        <div className="w-12 h-12 border-4 border-white/30 border-t-white rounded-full animate-spin" />
      </div>
    );
  }

  return (
    <div>
      <HeroSection get={get} />
      <FeelTheMomentBar />
      <PorQueFeelGoodSection />
      <NossosSaboresSection products={products} />
      <UmaFolhaSection />
      <TimelineSection2 get={get} />
      <TimelineImagesSection />
      <NovidadesSection />
      <VideoHeroFullWidth />
      <FindStoreSection />
      <FooterSection get={get} products={products} />
    </div>
  );
}