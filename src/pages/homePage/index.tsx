import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import type { TabType, ThemeType } from '../../types';
import Navigation from '../../modules/Navigation';
import Hero from '../../modules/Hero';
import TabSwitcher from '../../modules/TabSwitcher';
import BuyersSection from '../../modules/BuyersSection';
import SellersSection from '../../modules/SellersSection';
import Footer from '../../modules/Footer';
import { Routes } from 'router';

const HomePage = () => {
  const navigate = useNavigate();
  const [currentTab, setCurrentTab] = useState<TabType>('buyers');
  const [theme, setTheme] = useState<ThemeType>(getInitialTheme());

  useEffect(() => {
    applyTheme(theme);
  }, [theme]);

  function getInitialTheme(): ThemeType {
    const saved = localStorage.getItem('theme') as ThemeType | null;
    if (saved) return saved;
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  function applyTheme(theme: ThemeType): void {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
    localStorage.setItem('theme', theme);
  }

  const handleTabChange = (tab: TabType) => {
    setCurrentTab(tab);
  };

  const handleThemeToggle = () => {
    setTheme(prev => prev === 'light' ? 'dark' : 'light');
  };

  const handleStartOnboarding = () => {
    navigate(Routes.onboarding);
  };

  return (
    <div className="min-h-screen">
      <Navigation onThemeToggle={handleThemeToggle} />
      <Hero currentTab={currentTab} onTabChange={handleTabChange} />
      <TabSwitcher currentTab={currentTab} onTabChange={handleTabChange} />
      <BuyersSection currentTab={currentTab} />
      <SellersSection currentTab={currentTab} onStartOnboarding={handleStartOnboarding} />
      <Footer />
    </div>
  );
}

export { HomePage };
