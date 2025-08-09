import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import houseImage from "@assets/Rectangle 95 (1)_1754180967613.png";
import womanGreenRoomImage from "@assets/Rectangle 95 (2)_1754185374001.png";
import manWindTurbineImage from "@assets/Rectangle 95 (3)_1754185374000.png";

const onboardingData = [
  {
    id: 1,
    title: "Track Live Consumption",
    description: "Lorem Ipsum Dolor Sit Amet Consectetur. Quis Tortor Risus Lacus.",
    image: houseImage,
    bgColor: "bg-gradient-to-br from-blue-400 to-blue-600"
  },
  {
    id: 2,
    title: "Smart Energy Control",
    description: "Lorem Ipsum Dolor Sit Amet Consectetur. Quis Tortor Risus Lacus.",
    image: womanGreenRoomImage,
    bgColor: "bg-gradient-to-br from-green-400 to-green-600"
  },
  {
    id: 3,
    title: "Sustainable Future",
    description: "Lorem Ipsum Dolor Sit Amet Consectetur. Quis Tortor Risus Lacus.",
    image: manWindTurbineImage,
    bgColor: "bg-gradient-to-br from-gray-400 to-gray-600"
  }
];

export default function OnboardingPage() {
  const [currentStep, setCurrentStep] = useState(0);
  const [, setLocation] = useLocation();
  const [isVisible, setIsVisible] = useState(false);

  useEffect(() => {
    setIsVisible(true);
  }, []);

  const nextStep = () => {
    setIsVisible(false);
    setTimeout(() => {
      if (currentStep < onboardingData.length - 1) {
        setCurrentStep(prev => prev + 1);
        setIsVisible(true);
      } else {
        localStorage.setItem('onboardingCompleted', 'true');
        setLocation("/login");
      }
    }, 300);
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setIsVisible(false);
      setTimeout(() => {
        setCurrentStep(prev => prev - 1);
        setIsVisible(true);
      }, 300);
    }
  };

  const skipOnboarding = () => {
    localStorage.setItem('onboardingCompleted', 'true');
    setLocation("/login");
  };

  const currentData = onboardingData[currentStep];

  return (
    <div className="h-screen bg-white w-full flex flex-col overflow-hidden">
      {/* Skip button */}
      <div className="flex justify-end p-2">
        <Button 
          variant="ghost" 
          onClick={skipOnboarding}
          className="text-gray-500 hover:text-gray-700 hover:bg-gray-100 transition-all duration-200 active:scale-95 text-sm px-3 py-1"
        >
          Skip
        </Button>
      </div>

      {/* Image Section - optimal untuk mobile */}
      <div className="flex-1 flex items-center justify-center px-2 py-4 bg-white">
        <div className={`transform transition-all duration-700 ${isVisible ? 'scale-100 opacity-100' : 'scale-95 opacity-0'}`}>
          <img 
            src={currentData.image}
            alt={currentData.title}
            className="w-full h-auto max-h-56 object-contain rounded-xl shadow-md"
          />
        </div>
      </div>

      {/* Content Section - compact untuk mobile */}
      <div className="bg-white px-4 pb-4 pt-2 flex flex-col justify-end">
        <div className={`transform transition-all duration-500 delay-200 ${isVisible ? 'translate-y-0 opacity-100' : 'translate-y-4 opacity-0'} mb-4`}>
          <h2 className="text-lg font-bold text-gray-900 mb-2 text-center">
            {currentData.title}
          </h2>
          <p className="text-gray-600 text-center text-sm leading-snug px-2">
            {currentData.description}
          </p>
        </div>

        {/* Progress indicators */}
        <div className="flex justify-center space-x-2 mb-4">
          {onboardingData.map((_, index) => (
            <button
              key={index}
              onClick={() => {
                setIsVisible(false);
                setTimeout(() => {
                  setCurrentStep(index);
                  setIsVisible(true);
                }, 300);
              }}
              className={`h-1.5 w-6 rounded-full transition-all duration-300 hover:scale-110 ${
                index === currentStep ? 'bg-teal-600' : 'bg-gray-300 hover:bg-gray-400'
              }`}
            />
          ))}
        </div>

        {/* Navigation buttons */}
        <div className="flex items-center justify-between gap-3">
          <Button 
            variant="outline" 
            onClick={prevStep}
            disabled={currentStep === 0}
            className="flex items-center gap-1 disabled:opacity-50 hover:bg-gray-50 transition-all duration-200 active:scale-95 text-sm px-4 py-2"
          >
            ← Back
          </Button>

          <Button 
            onClick={nextStep}
            className="bg-teal-600 hover:bg-teal-700 text-white flex items-center gap-1 px-4 py-2 transition-all duration-200 active:scale-95 text-sm flex-1 max-w-32"
          >
            {currentStep === onboardingData.length - 1 ? 'Get Started' : 'Next →'}
          </Button>
        </div>
      </div>
    </div>
  );
}