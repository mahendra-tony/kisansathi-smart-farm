import { useState } from "react";
import { Helmet } from "react-helmet-async";
import AppHeader from "@/components/AppHeader";
import BottomNav from "@/components/BottomNav";
import HomeSection from "@/sections/HomeSection";
import DiseaseCheckSection from "@/sections/DiseaseCheckSection";
import MarketPricesSection from "@/sections/MarketPricesSection";
import LandConnectSection from "@/sections/LandConnectSection";
import MachinesSection from "@/sections/MachinesSection";
import FarmWorkSection from "@/sections/FarmWorkSection";
import SoilHealthSection from "@/sections/SoilHealthSection";
import OrganicMarketSection from "@/sections/OrganicMarketSection";
import { useLanguage } from "@/contexts/LanguageContext";

const Index = () => {
  const [active, setActive] = useState("home");
  const { t } = useLanguage();

  const renderSection = () => {
    switch (active) {
      case "home": return <HomeSection />;
      case "disease": return <DiseaseCheckSection />;
      case "market": return <MarketPricesSection />;
      case "land": return <LandConnectSection />;
      case "machines": return <MachinesSection />;
      case "work": return <FarmWorkSection />;
      case "soil": return <SoilHealthSection />;
      case "organic": return <OrganicMarketSection />;
      default: return <HomeSection />;
    }
  };

  return (
    <div className="min-h-screen bg-background flex flex-col">
      <Helmet>
        <title>KisanAI — Smart Farming Dashboard for Indian Farmers</title>
        <meta name="description" content="Your AI farming dashboard: chat advice, crop disease detection, live mandi prices, weather, soil health, and marketplaces — all in your language." />
        <link rel="canonical" href="https://kisansathi-smart-farm.lovable.app/" />
        <meta property="og:title" content="KisanAI — Smart Farming Dashboard for Indian Farmers" />
        <meta property="og:description" content="Your AI farming dashboard: chat advice, crop disease detection, live mandi prices, weather, soil health, and marketplaces — all in your language." />
        <meta property="og:url" content="https://kisansathi-smart-farm.lovable.app/" />
      </Helmet>
      <AppHeader />
      <main className="flex-1 px-4 py-4 pb-24 overflow-y-auto">
        <h2 className="text-lg font-extrabold text-foreground mb-4">{t.sectionTitles[active]}</h2>
        {renderSection()}
      </main>
      <BottomNav active={active} onNavigate={setActive} />
    </div>
  );
};

export default Index;
