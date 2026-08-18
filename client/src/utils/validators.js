// client/src/utils/validators.js

// ✅ Check if a string is a valid email
export const isValidEmail = (email) => {
  const regex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  return regex.test(email);
};

// ✅ Check if a password meets minimum strength
// At least 8 chars, one uppercase, one lowercase, one number
export const isStrongPassword = (password) => {
  const regex = /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d).{8,}$/;
  return regex.test(password);
};

// ✅ Check if a field is not empty
export const isRequired = (value) => {
  return value !== null && value !== undefined && value.toString().trim() !== "";
};

// ✅ Check if a bid amount is valid (positive number)
export const isValidBid = (amount) => {
  return !isNaN(amount) && Number(amount) > 0;
};

// ✅ Check if a string has minimum length
export const hasMinLength = (value, min) => {
  return value && value.length >= min;
};
