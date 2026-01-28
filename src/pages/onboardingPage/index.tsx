import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { OnboardingPhase, DealershipData } from 'types';
import {Phase1, Phase2, Phase3} from 'modules';
import { Routes } from 'router';

const OnboardingPage = () => {
  const navigate = useNavigate();
  const [phase, setPhase] = useState<OnboardingPhase>(1);
  const [dealershipData, setDealershipData] = useState<Partial<DealershipData>>({});

  const handleNext = () => {
    if (phase < 3) {
      setPhase((phase + 1) as OnboardingPhase);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handlePrev = () => {
    if (phase > 1) {
      setPhase((phase - 1) as OnboardingPhase);
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleGoHome = () => {
    navigate(Routes.home);
  };

  const handleComplete = () => {
    // TODO: Send data to backend API
    console.log('Dealership signup data:', dealershipData);
    alert('Partnership application submitted successfully! We\'ll be in touch soon.');
    handleGoHome();
  };

  return (
    <>
      {phase === 1 && (
        <Phase1 onNext={handleNext} onGoHome={handleGoHome} />
      )}
      {phase === 2 && (
        <Phase2
          onNext={handleNext}
          onPrev={handlePrev}
        />
      )}
      {phase === 3 && (
        <Phase3
          onPrev={handlePrev}
          onComplete={handleComplete}
        />
      )}
    </>
  );
}

export { OnboardingPage };