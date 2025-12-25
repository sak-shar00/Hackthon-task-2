import { createContext, useContext, useState, useEffect, useRef } from "react";

const FormContext = createContext();
const STORAGE_KEY = "admissionFormDraft";
const AUTOSAVE_DELAY = 2000; // 2 seconds

export const FormProvider = ({ children }) => {
  // Initialize from localStorage if available
  const [formData, setFormData] = useState(() => {
    try {
      const savedData = localStorage.getItem(STORAGE_KEY);
      return savedData ? JSON.parse(savedData) : {};
    } catch (error) {
      console.warn("Failed to load draft:", error);
      return {};
    }
  });

  const autosaveTimeoutRef = useRef(null);

  // Debounced autosave to localStorage
  const updateFormData = (stepData) => {
    setFormData((prev) => {
      const newData = { ...prev, ...stepData };

      // Clear existing timeout
      if (autosaveTimeoutRef.current) {
        clearTimeout(autosaveTimeoutRef.current);
      }

      // Set new debounced save
      autosaveTimeoutRef.current = setTimeout(() => {
        try {
          localStorage.setItem(STORAGE_KEY, JSON.stringify(newData));
          console.log("Draft saved to localStorage");
        } catch (error) {
          console.error("Failed to save draft:", error);
        }
      }, AUTOSAVE_DELAY);

      return newData;
    });
  };

  const resetFormData = () => {
    setFormData({});
    try {
      localStorage.removeItem(STORAGE_KEY);
      console.log("Draft cleared from localStorage");
    } catch (error) {
      console.error("Failed to clear draft:", error);
    }
  };

  // Cleanup timeout on unmount
  useEffect(() => {
    return () => {
      if (autosaveTimeoutRef.current) {
        clearTimeout(autosaveTimeoutRef.current);
      }
    };
  }, []);

  return (
    <FormContext.Provider value={{ formData, updateFormData, resetFormData }}>
      {children}
    </FormContext.Provider>
  );
};

export const useFormContextData = () => {
  const context = useContext(FormContext);
  if (!context) {
    throw new Error("useFormContextData must be used within FormProvider");
  }
  return context;
};
