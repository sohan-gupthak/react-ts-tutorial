export interface RegistrationFormData {
  fullName: string;
  email: string;
  username: string;
  password: string;
  confirmPassword: string;
  phone: string;
  experience: string; // number input — kept as string in state, parsed when validated
  dob: string;
  gender: string;
  country: string;
  bio: string;
  agreeToTerms: boolean;
}

export type RegistrationFormErrors = Partial<
  Record<keyof RegistrationFormData, string>
>;

export type RegistrationFormTouched = Partial<
  Record<keyof RegistrationFormData, string>
>;
