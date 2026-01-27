import type { TabType } from '../../types';
import Navigation from '../../modules/Navigation';
import Hero from '../../modules/Hero';
import TabSwitcher from '../../modules/TabSwitcher';
import BuyersSection from '../../modules/BuyersSection';
import SellersSection from '../../modules/SellersSection';
import Footer from '../../modules/Footer';

interface HomePageProps {
  currentTab: TabType;
  onTabChange: (tab: TabType) => void;
  onThemeToggle: () => void;
  onStartOnboarding: () => void;
}

function HomePage({ currentTab, onTabChange, onThemeToggle, onStartOnboarding }: HomePageProps) {
  return (
    <div className="min-h-screen">
      <Navigation onThemeToggle={onThemeToggle} />
      <Hero currentTab={currentTab} onTabChange={onTabChange} />
      <TabSwitcher currentTab={currentTab} onTabChange={onTabChange} />
      <BuyersSection currentTab={currentTab} />
      <SellersSection currentTab={currentTab} onStartOnboarding={onStartOnboarding} />
      <Footer />
    </div>
  );
}

export default HomePage;
