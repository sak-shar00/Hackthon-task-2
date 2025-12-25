import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { step2Schema } from "../schemas/step2Schema";
import { useFormContextData } from "../context/FormContext";
import { subjectsByClass } from "../utils/subjectsByClass";

const Step2 = ({ onNext, onBack }) => {
  const { formData, updateFormData } = useFormContextData();
  const selectedClass = formData.class;

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors, isValid },
  } = useForm({
    resolver: zodResolver(step2Schema),
    mode: "onChange",
    defaultValues: {
      subjects: formData.subjects || [],
      examGoal: formData.examGoal || "",
      weeklyHours: formData.weeklyHours || "",
      scholarship: formData.scholarship || false,
      percentage: formData.percentage || "",
      achievements: formData.achievements || "",
    },
  });

  const scholarship = watch("scholarship");
  const subjects = subjectsByClass[selectedClass] || [];

  const toggleSubject = (subject) => {
    const current = watch("subjects") || [];
    setValue(
      "subjects",
      current.includes(subject)
        ? current.filter((s) => s !== subject)
        : [...current, subject],
      { shouldValidate: true }
    );
  };

  const onSubmit = (data) => {
    updateFormData(data);
    onNext();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900">Academic Details</h2>
        <p className="text-sm text-gray-500 mt-2">
          Tell us about your academic information
        </p>
      </div>

      {/* Subjects */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-3">
          Select Subjects *
        </label>
        <div className="flex flex-wrap gap-2">
          {subjects.map((sub) => (
            <button
              type="button"
              key={sub}
              onClick={() => toggleSubject(sub)}
              className={`px-4 py-2 rounded-lg border-2 font-medium transition ${
                watch("subjects")?.includes(sub)
                  ? "bg-black text-white border-black"
                  : "bg-white text-gray-700 border-gray-300 hover:border-gray-400"
              }`}
            >
              {sub}
            </button>
          ))}
        </div>
        {errors.subjects && (
          <p className="text-red-500 text-sm mt-2">{errors.subjects.message}</p>
        )}
      </div>

      {/* Exam Goal */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          What is your exam goal? *
        </label>
        <select
          {...register("examGoal")}
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
        >
          <option value="">Select your goal</option>
          <option value="Board Excellence">Board Excellence</option>
          <option value="Concept Mastery">Concept Mastery</option>
          <option value="Competitive Prep">Competitive Prep (JEE/NEET)</option>
        </select>
        {errors.examGoal && (
          <p className="text-red-500 text-sm mt-1">{errors.examGoal.message}</p>
        )}
      </div>

      {/* Weekly Study Hours */}
      <div>
        <label className="block text-sm font-medium text-gray-700 mb-2">
          Weekly Study Hours (1-40) *
        </label>
        <input
          type="number"
          {...register("weeklyHours", { valueAsNumber: true })}
          placeholder="Enter hours per week"
          className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
        />
        {errors.weeklyHours && (
          <p className="text-red-500 text-sm mt-1">
            {errors.weeklyHours.message}
          </p>
        )}
      </div>

      {/* Scholarship Checkbox */}
      <div className="border border-gray-300 p-4 rounded-lg">
        <label className="flex items-center gap-3 cursor-pointer">
          <input
            type="checkbox"
            {...register("scholarship")}
            className="w-5 h-5 accent-black cursor-pointer"
          />
          <span className="text-gray-700 font-medium">
            Are you applying for scholarship?
          </span>
        </label>
      </div>

      {/* Conditional Scholarship Fields */}
      {scholarship && (
        <div className="border border-gray-300 p-4 rounded-lg space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Last Exam Percentage (0-100) *
            </label>
            <input
              type="number"
              {...register("percentage", { valueAsNumber: true })}
              placeholder="Enter your percentage"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-black"
            />
            {errors.percentage && (
              <p className="text-red-500 text-sm mt-1">
                {errors.percentage.message}
              </p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Achievements (Optional)
            </label>
            <textarea
              {...register("achievements")}
              placeholder="Mention any awards, certificates, or achievements..."
              rows="3"
              className="w-full px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
            />
          </div>
        </div>
      )}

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
          Continue to Next
        </button>
      </div>
    </form>
  );
};

export default Step2;
