/**
 * Fetch PIN Code Details from Free Postal API
 * Uses India Post's public API to get state and city from PIN code
 */

export const getPinDetailsFromAPI = async (pinCode) => {
  if (!pinCode || pinCode.length !== 6) {
    return null;
  }

  try {
    // Using free India Post postal API
    const response = await fetch(
      `https://api.postalpincode.in/pincode/${pinCode}`
    );

    if (!response.ok) {
      throw new Error(`HTTP error! status: ${response.status}`);
    }

    const data = await response.json();

    // API returns an array with status and postOffices
    if (data && data[0] && data[0].Status === "Success" && data[0].PostOffice) {
      const postOffice = data[0].PostOffice[0];
      return {
        state: postOffice.State,
        city: postOffice.District,
      };
    }

    return null;
  } catch (error) {
    console.error("PIN Code API Error:", error);
    // Return null on error - form will still work without auto-fill
    return null;
  }
};

/**
 * Fallback local PIN map (for when API is down)
 */
export const pinCodeMapLocal = {
  400001: { state: "Maharashtra", city: "Mumbai" },
  400002: { state: "Maharashtra", city: "Mumbai" },
  400003: { state: "Maharashtra", city: "Mumbai" },
  411001: { state: "Maharashtra", city: "Pune" },
  411002: { state: "Maharashtra", city: "Pune" },
  440001: { state: "Maharashtra", city: "Nagpur" },
  110001: { state: "Delhi", city: "New Delhi" },
  110002: { state: "Delhi", city: "New Delhi" },
  110005: { state: "Delhi", city: "New Delhi" },
  110006: { state: "Delhi", city: "New Delhi" },
  110007: { state: "Delhi", city: "New Delhi" },
  560001: { state: "Karnataka", city: "Bangalore" },
  560002: { state: "Karnataka", city: "Bangalore" },
  560003: { state: "Karnataka", city: "Bangalore" },
  560034: { state: "Karnataka", city: "Bangalore" },
  201001: { state: "Uttar Pradesh", city: "Noida" },
  201002: { state: "Uttar Pradesh", city: "Noida" },
  226001: { state: "Uttar Pradesh", city: "Lucknow" },
  226002: { state: "Uttar Pradesh", city: "Lucknow" },
  282001: { state: "Uttar Pradesh", city: "Agra" },
  302001: { state: "Rajasthan", city: "Jaipur" },
  302002: { state: "Rajasthan", city: "Jaipur" },
  302003: { state: "Rajasthan", city: "Jaipur" },
  500001: { state: "Telangana", city: "Hyderabad" },
  500002: { state: "Telangana", city: "Hyderabad" },
  500003: { state: "Telangana", city: "Hyderabad" },
  600001: { state: "Tamil Nadu", city: "Chennai" },
  600002: { state: "Tamil Nadu", city: "Chennai" },
  600003: { state: "Tamil Nadu", city: "Chennai" },
  700001: { state: "West Bengal", city: "Kolkata" },
  700002: { state: "West Bengal", city: "Kolkata" },
  700003: { state: "West Bengal", city: "Kolkata" },
  380001: { state: "Gujarat", city: "Ahmedabad" },
  380002: { state: "Gujarat", city: "Ahmedabad" },
  380005: { state: "Gujarat", city: "Ahmedabad" },
  160001: { state: "Punjab", city: "Chandigarh" },
  160002: { state: "Punjab", city: "Chandigarh" },
  160003: { state: "Punjab", city: "Chandigarh" },
};

/**
 * Get PIN details - tries API first, falls back to local map
 */
export const getPinDetails = async (pinCode) => {
  // Try API first
  const apiResult = await getPinDetailsFromAPI(pinCode);
  if (apiResult) {
    return apiResult;
  }

  // Fallback to local map
  return pinCodeMapLocal[pinCode] || null;
};
