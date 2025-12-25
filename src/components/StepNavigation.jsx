const StepNavigation = ({ currentStep, totalSteps }) => {
  return (
    <div className="text-center mb-6">
      <p className="text-sm text-gray-600">
        Step <span className="font-bold text-black">{currentStep}</span> of{" "}
        <span className="font-bold text-black">{totalSteps}</span>
      </p>
    </div>
  );
};

export default StepNavigation;
