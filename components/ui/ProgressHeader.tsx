import React from 'react';

interface ProgressHeaderProps {
  currentStep: number;
  totalSteps?: number;
}

const stepLabels = ['Fill Your Details', 'Verify Your Profile'];

export const ProgressHeader: React.FC<ProgressHeaderProps> = ({
  currentStep,
  totalSteps = 2,
}) => {
  return (
    <div className="w-full mb-4 sm:mb-5">
      <div className="flex items-start justify-start px-2 sm:px-0">
        {Array.from({ length: totalSteps }).map((_, index) => {
          const step = index + 1;
          const isActive = step === currentStep;
          const isCompleted = step < currentStep;
          
          return (
            <React.Fragment key={step}>
              <div className="flex flex-col items-center flex-shrink-0">
                <div
                  className={`
                    w-10 h-10 rounded-full flex items-center justify-center
                    font-bold text-sm transition-all duration-200
                    ${
                      isActive || isCompleted
                        ? 'bg-gradient-primary text-white'
                        : 'bg-transparent border-2 border-white text-white'
                    }
                  `}
                >
                  {isCompleted ? (
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                  ) : (
                    step
                  )}
                </div>
                <span className="mt-1.5 text-xs font-medium text-white whitespace-nowrap">
                  {stepLabels[index]}
                </span>
              </div>
              {step < totalSteps && (
                <div className="flex-1 mx-3 sm:mx-6 h-0.5 bg-white mt-5" />
              )}
            </React.Fragment>
          );
        })}
      </div>
    </div>
  );
};

