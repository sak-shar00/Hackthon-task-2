// PIN Code to State/City Mapping Database
export const pinCodeMap = {
  // Maharashtra
  400001: { state: "Maharashtra", city: "Mumbai" },
  400002: { state: "Maharashtra", city: "Mumbai" },
  400003: { state: "Maharashtra", city: "Mumbai" },
  411001: { state: "Maharashtra", city: "Pune" },
  411002: { state: "Maharashtra", city: "Pune" },
  440001: { state: "Maharashtra", city: "Nagpur" },

  // Delhi
  110001: { state: "Delhi", city: "New Delhi" },
  110002: { state: "Delhi", city: "New Delhi" },
  110005: { state: "Delhi", city: "New Delhi" },
  110006: { state: "Delhi", city: "New Delhi" },
  110007: { state: "Delhi", city: "New Delhi" },

  // Karnataka
  560001: { state: "Karnataka", city: "Bangalore" },
  560002: { state: "Karnataka", city: "Bangalore" },
  560003: { state: "Karnataka", city: "Bangalore" },
  560034: { state: "Karnataka", city: "Bangalore" },

  // Uttar Pradesh
  201001: { state: "Uttar Pradesh", city: "Noida" },
  201002: { state: "Uttar Pradesh", city: "Noida" },
  226001: { state: "Uttar Pradesh", city: "Lucknow" },
  226002: { state: "Uttar Pradesh", city: "Lucknow" },
  282001: { state: "Uttar Pradesh", city: "Agra" },

  // Rajasthan
  302001: { state: "Rajasthan", city: "Jaipur" },
  302002: { state: "Rajasthan", city: "Jaipur" },
  302003: { state: "Rajasthan", city: "Jaipur" },

  // Telangana
  500001: { state: "Telangana", city: "Hyderabad" },
  500002: { state: "Telangana", city: "Hyderabad" },
  500003: { state: "Telangana", city: "Hyderabad" },

  // Tamil Nadu
  600001: { state: "Tamil Nadu", city: "Chennai" },
  600002: { state: "Tamil Nadu", city: "Chennai" },
  600003: { state: "Tamil Nadu", city: "Chennai" },

  // West Bengal
  700001: { state: "West Bengal", city: "Kolkata" },
  700002: { state: "West Bengal", city: "Kolkata" },
  700003: { state: "West Bengal", city: "Kolkata" },

  // Gujarat
  380001: { state: "Gujarat", city: "Ahmedabad" },
  380002: { state: "Gujarat", city: "Ahmedabad" },
  380005: { state: "Gujarat", city: "Ahmedabad" },

  // Punjab
  160001: { state: "Punjab", city: "Chandigarh" },
  160002: { state: "Punjab", city: "Chandigarh" },
  160003: { state: "Punjab", city: "Chandigarh" },
};

/**
 * Get State and City from PIN Code
 * @param {string} pinCode - 6-digit PIN code
 * @returns {Object|null} - { state, city } or null if not found
 */
export const getPinDetails = (pinCode) => {
  if (!pinCode || pinCode.length !== 6) {
    return null;
  }
  return pinCodeMap[pinCode] || null;
};
