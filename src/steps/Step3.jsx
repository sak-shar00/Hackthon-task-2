import React, { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { step3Schema } from "../schemas/step3Schema";
import { useFormContextData } from "../context/FormContext";
import { getPinDetails } from "../utils/pinApi";

const Step3 = ({ onNext, onBack }) => {
  const { formData, updateFormData } = useFormContextData();

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isValid },
  } = useForm({
    resolver: zodResolver(step3Schema),
    mode: "onChange",
    defaultValues: {
      pinCode: formData.pinCode || "",
      state: formData.state || "",
      city: formData.city || "",
      address: formData.address || "",
      guardianName: formData.guardianName || "",
      guardianMobile: formData.guardianMobile || "",
      paymentPlan: formData.paymentPlan || "",
      paymentMode: formData.paymentMode || "",
    },
  });

  // Watch PIN code and auto-fill state/city from API
  const pinCode = watch("pinCode");
  const [isLoadingPin, setIsLoadingPin] = useState(false);

  const handlePinChange = async (e) => {
    const pin = e.target.value;
    if (pin.length === 6) {
      setIsLoadingPin(true);
      const pinDetails = await getPinDetails(pin);
      setIsLoadingPin(false);
      
      if (pinDetails) {
        // Auto-populate state and city fields
        setValue("state", pinDetails.state);
        setValue("city", pinDetails.city);
      } else {
        // Clear state and city if invalid pincode
        setValue("state", "");
        setValue("city", "");
      }
    }
  };

  const onSubmit = (data) => {
    updateFormData(data);
    onNext();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900">
          Address, Guardian & Payment
        </h2>
        <p className="text-sm text-gray-500 mt-2">
          Complete your contact and payment information
        </p>
      </div>

      {/* ADDRESS SECTION */}
      <div className="border border-gray-300 p-6 rounded-lg space-y-4">
        <h3 className="font-bold text-lg text-gray-900">Residential Address</h3>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            PIN Code (6 digits) *
          </label>
          <input
            {...register("pinCode")}
            placeholder="Enter PIN code"
            maxLength="6"
            onChange={(e) => {
              register("pinCode").onChange(e);
              handlePinChange(e);
            }}
            disabled={isLoadingPin}
            className={`w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black ${
              isLoadingPin ? "opacity-50 cursor-wait" : ""
            }`}
          />
          {errors.pinCode && (
            <p className="text-red-500 text-sm mt-1">
              {errors.pinCode.message}
            </p>
          )}
          {isLoadingPin && (
            <p className="text-blue-600 text-xs mt-1">
              Fetching location details...
            </p>
          )}
          {pinCode && pinCode.length === 6 && !isLoadingPin && (
            <p className="text-green-600 text-xs mt-1">
              
            </p>
          )}
        </div>

        <div className="grid grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              State / UT *
            </label>
            <input
              {...register("state")}
              placeholder="e.g., Maharashtra"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
            />
            {errors.state && (
              <p className="text-red-500 text-sm mt-1">
                {errors.state.message}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              City *
            </label>
            <input
              {...register("city")}
              placeholder="e.g., Mumbai"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
            />
            {errors.city && (
              <p className="text-red-500 text-sm mt-1">{errors.city.message}</p>
            )}
          </div>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Full Address *
          </label>
          <textarea
            {...register("address")}
            placeholder="Enter your complete address (House No., Street, Area, etc.)"
            rows="3"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black resize-none"
          />
          {errors.address && (
            <p className="text-red-500 text-sm mt-1">
              {errors.address.message}
            </p>
          )}
        </div>
      </div>

      {/* GUARDIAN SECTION */}
      <div className="border border-gray-300 p-6 rounded-lg space-y-4">
        <h3 className="font-bold text-lg text-gray-900">
          Guardian/Parent Details
        </h3>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Guardian Name *
          </label>
          <input
            {...register("guardianName")}
            placeholder="Enter guardian's full name"
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
          {errors.guardianName && (
            <p className="text-red-500 text-sm mt-1">
              {errors.guardianName.message}
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Guardian Mobile Number *
          </label>
          <div className="flex">
            <span className="px-4 py-2 bg-gray-100 border border-gray-300 border-r-0 rounded-l-lg text-gray-600 font-medium">
              +91
            </span>
            <input
              {...register("guardianMobile")}
              placeholder="Enter 10-digit mobile"
              className="flex-1 px-4 py-2 border border-gray-300 rounded-r-lg focus:outline-none focus:ring-2 focus:ring-black"
            />
          </div>
          {errors.guardianMobile && (
            <p className="text-red-500 text-sm mt-1">
              {errors.guardianMobile.message}
            </p>
          )}
        </div>
      </div>

      {/* PAYMENT SECTION */}
      <div className="border border-gray-300 p-6 rounded-lg space-y-4">
        <h3 className="font-bold text-lg text-gray-900">Payment Preferences</h3>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Payment Plan *
          </label>
          <select
            {...register("paymentPlan")}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
          >
            <option value="">Select payment plan</option>
            <option value="Quarterly">Quarterly (Every 3 months)</option>
            <option value="Half-Yearly">Half-Yearly (Every 6 months)</option>
            <option value="Annual">Annual (Full year)</option>
          </select>
          {errors.paymentPlan && (
            <p className="text-red-500 text-sm mt-1">
              {errors.paymentPlan.message}
            </p>
          )}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 mb-2">
            Payment Method *
          </label>
          <select
            {...register("paymentMode")}
            className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
          >
            <option value="">Select payment method</option>
            <option value="UPI">UPI (Google Pay, PhonePe, etc.)</option>
            <option value="Card">Debit/Credit Card</option>
            <option value="NetBanking">Net Banking</option>
          </select>
          {errors.paymentMode && (
            <p className="text-red-500 text-sm mt-1">
              {errors.paymentMode.message}
            </p>
          )}
        </div>
      </div>

      {/* Buttons */}
      <div className="flex justify-between gap-3 mt-8">
        <button
          type="button"
          onClick={onBack}
          className="px-6 py-3 border border-gray-300 text-gray-700 font-medium rounded-lg hover:bg-gray-50 transition"
        >
          Back
        </button>

        <button
          type="submit"
          disabled={!isValid}
          className="px-6 py-3 bg-black text-white font-medium rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-800 transition"
        >
          Review & Submit
        </button>
      </div>
    </form>
  );
};

export default Step3;
