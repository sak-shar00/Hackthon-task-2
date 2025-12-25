import { useState } from "react";
import { useFormContextData } from "../context/FormContext";
import ReviewCard from "../components/ReviewCard";

const Step4 = ({ onBack, onRestart }) => {
  const { formData } = useFormContextData();
  const [submitted, setSubmitted] = useState(false);

  // Separate form data by categories
  const personalData = {
    fullName: formData.fullName,
    email: formData.email,
    mobile: formData.mobile,
    class: formData.class,
    board: formData.board,
    language: formData.language,
  };

  const academicData = {
    subjects: formData.subjects,
    examGoal: formData.examGoal,
    weeklyHours: formData.weeklyHours,
    scholarship: formData.scholarship ? "Yes" : "No",
    percentage: formData.percentage,
    achievements: formData.achievements,
  };

  const addressData = {
    address: formData.address,
    city: formData.city,
    state: formData.state,
    pinCode: formData.pinCode,
    guardianName: formData.guardianName,
    guardianMobile: formData.guardianMobile,
    paymentPlan: formData.paymentPlan,
    paymentMode: formData.paymentMode,
  };

  const handleSubmit = () => {
    console.log("Final Submitted Data:", formData);

    setTimeout(() => {
      setSubmitted(true);
    }, 800);
  };

  if (submitted) {
    return (
      <div className="max-w-2xl mx-auto text-center py-20 space-y-8">
        <h2 className="text-3xl font-bold text-gray-900">
          Submission Successful
        </h2>

        <div className="border border-gray-300 rounded-lg p-8 space-y-4">
          <p className="text-gray-700 text-lg">
            Your admission form has been successfully submitted.
          </p>
          <p className="text-gray-600">
            Confirmation email will be sent to{" "}
            <span className="font-semibold text-gray-900">
              {formData.email}
            </span>
          </p>
        </div>

        <div className="bg-white border-2 border-gray-900 rounded-lg p-6">
          <p className="text-sm text-gray-600 mb-3">REFERENCE ID</p>
          <p className="text-3xl font-bold text-gray-900 font-mono tracking-wider">
            {Math.random().toString(36).substring(2, 11).toUpperCase()}
          </p>
        </div>

        <p className="text-gray-600 text-sm italic">
          Please keep this reference ID for your records.
        </p>

        <button
          onClick={onRestart}
          className="mt-8 px-8 py-3 bg-black text-white font-medium rounded-lg hover:bg-gray-800 transition"
        >
          Submit Another Form
        </button>
      </div>
    );
  }

  return (
    <div className="max-w-3xl mx-auto space-y-6">
      <div className="mb-8">
        <h2 className="text-3xl font-bold text-gray-900">
          Review Your Details
        </h2>
        <p className="text-gray-500 text-sm mt-2">
          Please carefully review your information before final submission
        </p>
      </div>

      <ReviewCard title="Personal Details" data={personalData} />
      <ReviewCard title="Academic Details" data={academicData} />
      <ReviewCard title="Address & Guardian Information" data={addressData} />

      {/* Important Notice */}
      <div className="border border-gray-300 p-4 rounded-lg bg-white">
        <p className="text-sm text-gray-700">
          <span className="font-bold text-gray-900">Note:</span> Once submitted,
          your form cannot be modified. Please review all information carefully.
        </p>
      </div>

      {/* Buttons */}
      <div className="flex justify-between gap-3 mt-8">
        <button
          onClick={onBack}
          className="px-6 py-3 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition"
        >
          Back to Edit
        </button>

        <button
          onClick={handleSubmit}
          className="px-6 py-3 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 transition shadow-md"
        >
          Submit Form
        </button>
      </div>
    </div>
  );
};

export default Step4;
