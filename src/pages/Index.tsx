import BaseLayout from "@/components/layout/BaseLayout";
import HeroSection from "@/components/landing/HeroSection";
import AboutSection from "@/components/landing/AboutSection";
import HowItWorksSection from "@/components/landing/HowItWorksSection";
import FAQSection from "@/components/landing/FAQSection";
import StatsSection from "@/components/landing/StatsSection";
import TrendingSection from "@/components/landing/TrendingSection";
import FAQDropdownSection from "@/components/landing/FAQDropdownSection";
import RoadmapSection from "@/components/landing/RoadmapSection";
import ScrollExpandMedia from "@/components/ui/scroll-expand-media";
import { DonationModals } from "@/components/landing/DonationModals";
import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { motion, AnimatePresence } from "framer-motion";
import { Clock, Play } from "lucide-react";

const Index = () => {
  const navigate = useNavigate();

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  const homeVideo = {
    src: 'https://v1.pexels.com/video-files/5532765/5532765-uhd_2160_3840_25fps.mp4', 
    poster: 'https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg',
    background: 'https://images.pexels.com/photos/3184418/pexels-photo-3184418.jpeg',
    title: 'Helping Initiatives',
    date: 'Est. 2026',
    scrollText: 'Scroll to Explore Our Impact'
  };

  return (
    <ScrollExpandMedia
      mediaType='video'
      mediaSrc={homeVideo.src}
      posterSrc={homeVideo.poster}
      bgImageSrc={homeVideo.background}
      title={homeVideo.title}
      textBlend
    >
      <div className="relative z-50 -mt-20 sm:-mt-32 lg:-mt-60">
        <DonationModals />
      </div>

      <BaseLayout>
        <div id="hero">
          <HeroSection onGetStarted={() => navigate("/auth")} />
        </div>

        <StatsSection />
        
        <TrendingSection />

        <RoadmapSection />

        <AboutSection />
        
        <div id="how-it-works">
          <HowItWorksSection />
        </div>

        <FAQDropdownSection />
        
        <FAQSection />
      </BaseLayout>
    </ScrollExpandMedia>
  );
};

export default Index;
