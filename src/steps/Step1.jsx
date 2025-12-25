import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { step1Schema } from "../schemas/step1Schema";
import { useFormContextData } from "../context/FormContext";

const Step1 = ({ onNext }) => {
  const { formData, updateFormData } = useFormContextData();

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm({
    resolver: zodResolver(step1Schema),
    mode: "onChange",
    defaultValues: {
      fullName: formData.fullName || "",
      email: formData.email || "",
      mobile: formData.mobile || "",
      class: formData.class || "",
      board: formData.board || "",
      language: formData.language || "",
    },
  });

  const onSubmit = (data) => {
    updateFormData(data);
    onNext();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900">
          Student Personal Details
        </h2>
        <p className="text-sm text-gray-500 mt-2">
          Please provide your basic information
        </p>
      </div>

      {/* Full Name */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Full Name *
        </label>
        <input
          {...register("fullName")}
          placeholder="Enter your full name"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
        />
        {errors.fullName && (
          <p className="text-red-500 text-sm mt-1">{errors.fullName.message}</p>
        )}
      </div>

      {/* Email */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Email Address *
        </label>
        <input
          {...register("email")}
          type="email"
          placeholder="Enter your email"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
        />
        {errors.email && (
          <p className="text-red-500 text-sm mt-1">{errors.email.message}</p>
        )}
      </div>

      {/* Mobile Number */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Mobile Number *
        </label>
        <div className="flex">
          <span className="px-4 py-2 bg-gray-100 border border-gray-300 border-r-0 rounded-l-lg text-gray-600 font-medium">
            +91
          </span>
          <input
            {...register("mobile")}
            placeholder="Enter 10-digit mobile number"
            className="flex-1 px-4 py-2 border border-gray-300 rounded-r-lg focus:outline-none focus:ring-2 focus:ring-black"
          />
        </div>
        {errors.mobile && (
          <p className="text-red-500 text-sm mt-1">{errors.mobile.message}</p>
        )}
      </div>

      {/* Class */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Class *
        </label>
        <select
          {...register("class")}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
        >
          <option value="">Select your class</option>
          <option value="9">9th Grade</option>
          <option value="10">10th Grade</option>
          <option value="11">11th Grade</option>
          <option value="12">12th Grade</option>
        </select>
        {errors.class && (
          <p className="text-red-500 text-sm mt-1">{errors.class.message}</p>
        )}
      </div>

      {/* Board */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Board *
        </label>
        <select
          {...register("board")}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
        >
          <option value="">Select your board</option>
          <option value="CBSE">CBSE</option>
          <option value="ICSE">ICSE</option>
          <option value="State Board">State Board</option>
        </select>
        {errors.board && (
          <p className="text-red-500 text-sm mt-1">{errors.board.message}</p>
        )}
      </div>

      {/* Language */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Preferred Language of Instruction *
        </label>
        <select
          {...register("language")}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
        >
          <option value="">Select preferred language</option>
          <option value="English">English</option>
          <option value="Hindi">Hindi</option>
          <option value="Hinglish">Hinglish (Mix)</option>
        </select>
        {errors.language && (
          <p className="text-red-500 text-sm mt-1">{errors.language.message}</p>
        )}
      </div>

      {/* Submit Button */}
      <button
        type="submit"
        disabled={!isValid}
        className="w-full mt-8 bg-black text-white font-medium py-3 rounded-lg disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-800 transition"
      >
        Continue to Next
      </button>
    </form>
  );
};

export default Step1;
