const ProgressBar = ({ currentStep }) => {
  const steps = [
    { number: 1, label: "Personal" },
    { number: 2, label: "Academic" },
    { number: 3, label: "Address" },
    { number: 4, label: "Review" },
  ];

  return (
    <div className="flex items-center justify-between mb-8 px-4">
      {steps.map((step, index) => (
        <div key={step.number} className="flex items-center flex-1">
          {/* Step Circle */}
          <div
            className={`w-10 h-10 rounded-full flex items-center justify-center font-bold transition-all ${
              currentStep >= step.number
                ? "bg-black text-white"
                : "bg-gray-200 text-gray-600"
            }`}
          >
            {step.number}
          </div>

          {/* Step Label */}
          <span
            className={`ml-2 text-sm font-medium ${
              currentStep >= step.number ? "text-black" : "text-gray-400"
            }`}
          >
            {step.label}
          </span>

          {/* Connector Line */}
          {index < steps.length - 1 && (
            <div
              className={`flex-1 h-1 mx-2 transition-all ${
                currentStep > step.number ? "bg-black" : "bg-gray-200"
              }`}
            />
          )}
        </div>
      ))}
    </div>
  );
};

export default ProgressBar;
