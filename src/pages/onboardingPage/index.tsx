import type { OnboardingPhase, DealershipData } from 'types';
import {Phase1, Phase2, Phase3} from 'modules';


interface OnboardingPageProps {
  phase: OnboardingPhase;
  dealershipData: Partial<DealershipData>;
  onPhaseChange: (phase: OnboardingPhase) => void;
  onDataUpdate: (data: Partial<DealershipData>) => void;
  onGoHome: () => void;
}

function OnboardingPage({
  phase,
  dealershipData,
  onPhaseChange,
  onDataUpdate,
  onGoHome
}: OnboardingPageProps) {
  const handleNext = () => {
    if (phase < 3) {
      onPhaseChange((phase + 1) as OnboardingPhase);
    }
  };

  const handlePrev = () => {
    if (phase > 1) {
      onPhaseChange((phase - 1) as OnboardingPhase);
    }
  };

  const handleComplete = () => {
    // TODO: Send data to backend API
    console.log('Dealership signup data:', dealershipData);
    alert('Partnership application submitted successfully! We\'ll be in touch soon.');
    onGoHome();
  };

  return (
    <>
      {phase === 1 && (
        <Phase1 onNext={handleNext} onGoHome={onGoHome} />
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

export default OnboardingPage;
