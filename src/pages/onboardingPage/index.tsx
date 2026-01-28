import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import type { OnboardingPhase, DealershipData } from 'types';
import {Phase1, Phase2, Phase3} from 'modules';
import { Routes } from 'router';
import { dealerService, type DealerOnboardingData } from '../../services/dealer.service';

const OnboardingPage = () => {
  const navigate = useNavigate();
  const [phase, setPhase] = useState<OnboardingPhase>(1);
  const [dealershipData, setDealershipData] = useState<Partial<DealershipData>>({});
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);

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

  const handlePhase2Data = (data: DealershipData) => {
    setDealershipData(prev => ({ ...prev, ...data }));
    handleNext();
  };

  const handleGoHome = () => {
    navigate(Routes.home);
  };

  const handleComplete = async (dbData: {
    dbHost: string;
    dbPort: string;
    dbName: string;
    dbUser: string;
    dbPassword: string;
  }) => {
    setIsSubmitting(true);
    setError(null);

    try {
      // Combine all data from Phase 2 and Phase 3
      const completeData: DealerOnboardingData = {
        dealershipName: dealershipData.dealershipName || '',
        contactName: dealershipData.contactName || '',
        email: dealershipData.email || '',
        phone: dealershipData.phone || '',
        locations: dealershipData.locations,
        staffCapacity: dealershipData.staffCapacity,
        inventoryRange: dealershipData.inventoryRange,
        dbHost: dbData.dbHost,
        dbPort: dbData.dbPort,
        dbName: dbData.dbName,
        dbUser: dbData.dbUser,
        dbPassword: dbData.dbPassword,
      };

      const response = await dealerService.onboard(completeData);

      if (response.success) {
        alert(response.message || 'Partnership application submitted successfully! We\'ll be in touch soon.');
        handleGoHome();
      } else {
        setError(response.message || 'Failed to submit application. Please try again.');
      }
    } catch (err) {
      console.error('Error submitting application:', err);
      setError('An unexpected error occurred. Please try again.');
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <>
      {phase === 1 && (
        <Phase1 onNext={handleNext} onGoHome={handleGoHome} />
      )}
      {phase === 2 && (
        <Phase2
          onNext={handlePhase2Data}
          onPrev={handlePrev}
          initialData={dealershipData as DealershipData}
        />
      )}
      {phase === 3 && (
        <Phase3
          onPrev={handlePrev}
          onComplete={handleComplete}
          isSubmitting={isSubmitting}
          error={error}
        />
      )}
    </>
  );
}

export { OnboardingPage };