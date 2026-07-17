import {
  NAME_REGEX,
  EMAIL_REGEX,
  USERNAME_REGEX,
  PASSWORD_REGEX,
  PHONE_REGEX,
} from "./regex.patterns";

export const validateFullName = (value: string): string => {
  const trimmed = value.trim();
  if (!trimmed) return "Full name is required.";
  if (trimmed.length < 2 || trimmed.length > 50) {
    return "Name must be between 2 and 50 characters.";
  }
  if (!NAME_REGEX.test(trimmed)) {
    return "Only letters and single spaces between words are allowed.";
  }
  return "";
};

export const validateEmail = (value: string): string => {
  const trimmed = value.trim();
  if (!trimmed) return "Email is required.";
  if (!EMAIL_REGEX.test(trimmed)) {
    return "Enter a valid email address, e.g. example@gmail.com.";
  }
  return "";
};

export const validateUsername = (value: string): string => {
  const trimmed = value.trim();
  if (!trimmed) return "Username is required.";
  if (!USERNAME_REGEX.test(trimmed)) {
    return "Username must be 3-20 characters: letters, numbers, underscore only.";
  }
  return "";
};

export const validatePassword = (value: string): string => {
  if (!value) return "Password is required.";
  if (!PASSWORD_REGEX.test(value)) {
    return "Min 8 characters, incl. 1 uppercase, 1 lowercase, 1 number & 1 special character.";
  }
  return "";
};

export const validateConfirmPassword = (
  password: string,
  confirmPassword: string,
): string => {
  if (!confirmPassword) return "Please confirm your password.";
  if (password !== confirmPassword) return "Passwords do not match.";
  return "";
};

export const validatePhone = (value: string): string => {
  const trimmed = value.trim();
  if (!trimmed) return "Phone number is required.";
  if (!PHONE_REGEX.test(trimmed)) {
    return "Enter a valid 10-digit mobile number.";
  }
  return "";
};

export const validateExperience = (value: string): string => {
  if (value === "" || value === null || value === undefined) {
    return "Years of experience is required.";
  }
  const num = Number(value);
  if (Number.isNaN(num)) return "Experience must be a number.";
  if (num < 0 || num > 50) return "Experience must be between 0 and 50.";
  return "";
};

export const validateDob = (value: string): string => {
  if (!value) return "Date of birth is required.";
  const dob = new Date(value);
  if (Number.isNaN(dob.getTime())) return "Enter a valid date.";

  const today = new Date();
  if (dob > today) return "Date of birth cannot be in the future.";

  let age = today.getFullYear() - dob.getFullYear();
  const monthDiff = today.getMonth() - dob.getMonth();
  if (monthDiff < 0 || (monthDiff === 0 && today.getDate() < dob.getDate())) {
    age--;
  }
  if (age < 18) return "You must be at least 18 years old.";
  return "";
};

export const validateGender = (value: string): string => {
  if (!value) return "Please select a gender.";
  return "";
};

export const validateCountry = (value: string): string => {
  if (!value) return "Please select a country.";
  return "";
};

export const validateBio = (value: string): string => {
  const trimmed = value.trim();
  if (!trimmed) return "Bio is required.";
  if (trimmed.length < 10) return "Bio must be at least 10 characters.";
  if (trimmed.length > 500) return "Bio cannot exceed 500 characters.";
  return "";
};

export const validateTerms = (value: boolean): string => {
  if (!value) return "You must accept to the terms.";

  return "";
};
