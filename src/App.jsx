import { useState } from "react";
import Step1 from "./steps/Step1";
import Step2 from "./steps/Step2";
import Step3 from "./steps/Step3";
import Step4 from "./steps/Step4";
import { FormProvider, useFormContextData } from "./context/FormContext";
import ProgressBar from "./components/ProgressBar";
import StepNavigation from "./components/StepNavigation";
import "./App.css";

function AppContent() {
  const [step, setStep] = useState(1);
  const { resetFormData } = useFormContextData();

  const handleRestart = () => {
    resetFormData();
    setStep(1);
  };

  return (
    <div className="app-container">
      <div className="form-container">
        {/* Progress Bar */}
        <ProgressBar currentStep={step} />

        {/* Step Navigation */}
        <StepNavigation currentStep={step} totalSteps={4} />

        {/* Form Steps */}
        {step === 1 && <Step1 onNext={() => setStep(2)} />}
        {step === 2 && (
          <Step2 onNext={() => setStep(3)} onBack={() => setStep(1)} />
        )}
        {step === 3 && (
          <Step3 onNext={() => setStep(4)} onBack={() => setStep(2)} />
        )}
        {step === 4 && (
          <Step4 onBack={() => setStep(3)} onRestart={handleRestart} />
        )}
      </div>
    </div>
  );
}

function App() {
  return (
    <FormProvider>
      <AppContent />
    </FormProvider>
  );
}

export default App;
