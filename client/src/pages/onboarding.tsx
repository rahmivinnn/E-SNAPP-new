import { useState, useEffect } from "react";
import { useLocation } from "wouter";
import { Button } from "@/components/ui/button";
import { ChevronRight, ChevronLeft } from "lucide-react";
import onboarding1 from "@assets/On boarding (1)_1754180560406.png";
import onboarding2 from "@assets/On boarding 2_1754180560406.png";
import onboarding3 from "@assets/On boarding 3_1754180560405.png";

const onboardingData = [
  {
    id: 1,
    title: "Monitor Your Energy",
    description: "Track real-time energy consumption and get insights into your usage patterns.",
    image: onboarding1
  },
  {
    id: 2,
    title: "Save Money",
    description: "Get personalized recommendations to reduce your energy bills and save costs.",
    image: onboarding2
  },
  {
    id: 3,
    title: "Go Green",
    description: "Reduce your carbon footprint and contribute to a sustainable future.",
    image: onboarding3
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
    if (currentStep < onboardingData.length - 1) {
      setCurrentStep(prev => prev + 1);
    } else {
      // Finish onboarding, go to home
      setLocation("/home");
    }
  };

  const prevStep = () => {
    if (currentStep > 0) {
      setCurrentStep(prev => prev - 1);
    }
  };

  const skipOnboarding = () => {
    setLocation("/home");
  };

  const currentData = onboardingData[currentStep];

  return (
    <div className="max-w-md mx-auto bg-white min-h-screen flex flex-col">
      {/* Skip button */}
      <div className="flex justify-end p-4">
        <Button 
          variant="ghost" 
          onClick={skipOnboarding}
          className="text-gray-500 hover:text-gray-700"
        >
          Skip
        </Button>
      </div>

      {/* Content */}
      <div className={`flex-1 flex flex-col items-center justify-center px-6 transition-all duration-500 ${isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}>
        {/* Image */}
        <div className="mb-8 transition-all duration-700 transform">
          <img 
            src={currentData.image} 
            alt={currentData.title}
            className="w-64 h-64 object-contain"
          />
        </div>

        {/* Text content */}
        <div className="text-center mb-8">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">
            {currentData.title}
          </h1>
          <p className="text-gray-600 text-base leading-relaxed">
            {currentData.description}
          </p>
        </div>

        {/* Progress indicators */}
        <div className="flex space-x-2 mb-8">
          {onboardingData.map((_, index) => (
            <div
              key={index}
              className={`h-2 w-8 rounded-full transition-all duration-300 ${
                index === currentStep ? 'bg-teal-600' : 'bg-gray-300'
              }`}
            />
          ))}
        </div>
      </div>

      {/* Navigation */}
      <div className="flex items-center justify-between p-6">
        <Button 
          variant="ghost" 
          onClick={prevStep}
          disabled={currentStep === 0}
          className="flex items-center gap-2 disabled:opacity-50"
        >
          <ChevronLeft className="h-4 w-4" />
          Back
        </Button>

        <Button 
          onClick={nextStep}
          className="bg-teal-600 hover:bg-teal-700 text-white flex items-center gap-2 px-6"
        >
          {currentStep === onboardingData.length - 1 ? 'Get Started' : 'Next'}
          <ChevronRight className="h-4 w-4" />
        </Button>
      </div>
    </div>
  );
}