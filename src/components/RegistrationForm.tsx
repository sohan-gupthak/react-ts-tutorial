import { ChangeEvent, FocusEvent, FormEvent, useState } from "react";
import {
  RegistrationFormData,
  RegistrationFormErrors,
  RegistrationFormTouched,
} from "../types/form.types";
import {
  validateFullName,
  validateEmail,
  validateUsername,
  validatePassword,
  validateConfirmPassword,
  validatePhone,
  validateExperience,
  validateDob,
  validateGender,
  validateCountry,
  validateBio,
  validateTerms,
} from "../validations/validators";

const initialFormData: RegistrationFormData = {
  fullName: "",
  email: "",
  username: "",
  password: "",
  confirmPassword: "",
  phone: "",
  experience: "",
  dob: "",
  gender: "",
  country: "",
  bio: "",
  agreeToTerms: false,
};

const RegistrationForm = () => {
  const [formData, setFormData] =
    useState<RegistrationFormData>(initialFormData);
  const [errors, setErrors] = useState<RegistrationFormErrors>({});
  const [touched, setTouched] = useState<RegistrationFormTouched>({});
  const [submitSuccess, setSubmitSuccess] = useState<boolean>(false);

  const validateSingleField = (
    name: keyof RegistrationFormData,
    data: RegistrationFormData,
  ): string => {
    switch (name) {
      case "fullName":
        return validateFullName(data.fullName);
      case "email":
        return validateEmail(data.email);
      case "username":
        return validateUsername(data.username);
      case "password":
        return validatePassword(data.password);
      case "confirmPassword":
        return validateConfirmPassword(data.password, data.confirmPassword);
      case "phone":
        return validatePhone(data.phone);
      case "experience":
        return validateExperience(data.experience);
      case "dob":
        return validateDob(data.dob);
      case "gender":
        return validateGender(data.gender);
      case "country":
        return validateCountry(data.country);
      case "bio":
        return validateBio(data.bio);
      case "agreeToTerms":
        return validateTerms(data.agreeToTerms);
      default:
        return "";
    }
  };

  const validateForm = (data: RegistrationFormData): RegistrationFormErrors => {
    const newErrors: RegistrationFormErrors = {};

    (Object.keys(data) as (keyof RegistrationFormData)[]).forEach((field) => {
      const error = validateSingleField(field, data);
      if (error) newErrors[field] = error;
    });

    return newErrors;
  };

  const handleBlur = (
    event: FocusEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const { name } = event.target;
    setTouched((prev) => ({ ...prev, [name]: true }));
    const error = validateSingleField(
      name as keyof RegistrationFormData,
      formData,
    );
    setErrors((prev) => ({ ...prev, [name]: error }));
  };

  const handleChange = (
    event: ChangeEvent<
      HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement
    >,
  ) => {
    const { name, value, type } = event.target;
    const fieldValue =
      type === "checkbox" ? (event.target as HTMLInputElement).checked : value;
    const updatedData = { ...formData, [name]: fieldValue };
    setFormData(updatedData);

    // Live updates errors
    if (touched[name as keyof RegistrationFormData]) {
      const error = validateSingleField(
        name as keyof RegistrationFormData,
        formData,
      );
      setErrors((prev) => ({ ...prev, [name]: error }));
    }

    // Keep confirmPassword in sync whenever password changes after
    if (name == "password" && touched.confirmPassword) {
      const error = validateConfirmPassword(value, updatedData.confirmPassword);
      setErrors((prev) => ({ ...prev, confirmPassword: error }));
    }
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setSubmitSuccess(false);

    const newErrors = validateForm(formData);
    setErrors(newErrors);

    // Mark every field touched so all errors render, even for fields
    // the user never clicked into.
    const allTouched = (
      Object.keys(formData) as (keyof RegistrationFormData)[]
    ).reduce(
      (acc, key) => ({ ...acc, [key]: true }),
      {} as RegistrationFormTouched,
    );
    setTouched(allTouched);

    if (Object.keys(newErrors).length === 0) {
      console.log("Form submitted:", formData);
      setSubmitSuccess(true);
      setFormData(initialFormData);
      setTouched({});
      setErrors({});
    }
  };

  const isInvalid = (field: keyof RegistrationFormData) =>
    Boolean(touched[field] && errors[field]);
  const isValid = (field: keyof RegistrationFormData) =>
    Boolean(touched[field] && !errors[field]);

  return (
    <div className="container my-5" style={{ maxWidth: "700px" }}>
      <h2 className="mb-4">Registration Form</h2>

      {submitSuccess && (
        <div className="alert alert-success" role="alert">
          Form Submitted Successfully
        </div>
      )}

      <form noValidate onSubmit={handleSubmit}>
        <div className="mb-3">
          <label htmlFor="fullName" className="form-label">
            Full Name
          </label>
          <input
            type="text"
            id="fullName"
            name="fullName"
            className={`form-control ${isInvalid("fullName") ? "is-invalid" : isValid("fullName") ? "is-valid" : ""}`} // TODO: complete styling for error, success
            value={formData.fullName}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Sohan Guptha"
          />
          {isValid("fullName") && (
            <div className="invalid-feedback">{errors.fullName}</div>
          )}
        </div>
        <div className="mb-3">
          <label htmlFor="email" className="form-label">
            Email
          </label>
          <input
            type="email"
            id="email"
            name="email"
            className={`form-control ${isInvalid("email") ? "is-invalid" : isValid("email") ? "is-valid" : ""}`}
            value={formData.email}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="example@gmail.com"
          />
          {isInvalid("email") && (
            <div className="invalid-feedback">{errors.email}</div>
          )}
        </div>

        {/* Username — text */}
        <div className="mb-3">
          <label htmlFor="username" className="form-label">
            Username
          </label>
          <input
            type="text"
            id="username"
            name="username"
            className={`form-control ${isInvalid("username") ? "is-invalid" : isValid("username") ? "is-valid" : ""}`}
            value={formData.username}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="john_doe123"
          />
          {isInvalid("username") && (
            <div className="invalid-feedback">{errors.username}</div>
          )}
        </div>

        {/* Password */}
        <div className="mb-3">
          <label htmlFor="password" className="form-label">
            Password
          </label>
          <input
            type="password"
            id="password"
            name="password"
            className={`form-control ${isInvalid("password") ? "is-invalid" : isValid("password") ? "is-valid" : ""}`}
            value={formData.password}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="••••••••"
          />
          {isInvalid("password") && (
            <div className="invalid-feedback">{errors.password}</div>
          )}
        </div>

        {/* Confirm Password */}
        <div className="mb-3">
          <label htmlFor="confirmPassword" className="form-label">
            Confirm Password
          </label>
          <input
            type="password"
            id="confirmPassword"
            name="confirmPassword"
            className={`form-control ${isInvalid("confirmPassword") ? "is-invalid" : isValid("confirmPassword") ? "is-valid" : ""}`}
            value={formData.confirmPassword}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="••••••••"
          />
          {isInvalid("confirmPassword") && (
            <div className="invalid-feedback">{errors.confirmPassword}</div>
          )}
        </div>

        {/* Phone — text */}
        <div className="mb-3">
          <label htmlFor="phone" className="form-label">
            Phone Number
          </label>
          <input
            type="tel"
            id="phone"
            name="phone"
            className={`form-control ${isInvalid("phone") ? "is-invalid" : isValid("phone") ? "is-valid" : ""}`}
            value={formData.phone}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="9876543210"
          />
          {isInvalid("phone") && (
            <div className="invalid-feedback">{errors.phone}</div>
          )}
        </div>

        {/* Experience — number */}
        <div className="mb-3">
          <label htmlFor="experience" className="form-label">
            Years of Experience
          </label>
          <input
            type="number"
            id="experience"
            name="experience"
            className={`form-control ${isInvalid("experience") ? "is-invalid" : isValid("experience") ? "is-valid" : ""}`}
            value={formData.experience}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="2"
            min={0}
            max={50}
          />
          {isInvalid("experience") && (
            <div className="invalid-feedback">{errors.experience}</div>
          )}
        </div>

        {/* Date of Birth — date */}
        <div className="mb-3">
          <label htmlFor="dob" className="form-label">
            Date of Birth
          </label>
          <input
            type="date"
            id="dob"
            name="dob"
            className={`form-control ${isInvalid("dob") ? "is-invalid" : isValid("dob") ? "is-valid" : ""}`}
            value={formData.dob}
            onChange={handleChange}
            onBlur={handleBlur}
          />
          {isInvalid("dob") && (
            <div className="invalid-feedback">{errors.dob}</div>
          )}
        </div>

        {/* Gender — radio */}
        <div className="mb-3">
          <label className="form-label d-block">Gender</label>
          {["Male", "Female", "Other"].map((option) => (
            <div className="form-check form-check-inline" key={option}>
              <input
                type="radio"
                id={`gender-${option}`}
                name="gender"
                value={option}
                className={`form-check-input ${isInvalid("gender") ? "is-invalid" : ""}`}
                checked={formData.gender === option}
                onChange={handleChange}
                onBlur={handleBlur}
              />
              <label className="form-check-label" htmlFor={`gender-${option}`}>
                {option}
              </label>
            </div>
          ))}
          {isInvalid("gender") && (
            <div className="invalid-feedback d-block">{errors.gender}</div>
          )}
        </div>

        {/* Country — select */}
        <div className="mb-3">
          <label htmlFor="country" className="form-label">
            Country
          </label>
          <select
            id="country"
            name="country"
            className={`form-select ${isInvalid("country") ? "is-invalid" : isValid("country") ? "is-valid" : ""}`}
            value={formData.country}
            onChange={handleChange}
            onBlur={handleBlur}
          >
            <option value="">-- Select Country --</option>
            <option value="India">India</option>
            <option value="USA">USA</option>
            <option value="UK">UK</option>
            <option value="Canada">Canada</option>
            <option value="Australia">Australia</option>
          </select>
          {isInvalid("country") && (
            <div className="invalid-feedback">{errors.country}</div>
          )}
        </div>

        {/* Bio — textarea */}
        <div className="mb-3">
          <label htmlFor="bio" className="form-label">
            Bio
          </label>
          <textarea
            id="bio"
            name="bio"
            rows={3}
            className={`form-control ${isInvalid("bio") ? "is-invalid" : isValid("bio") ? "is-valid" : ""}`}
            value={formData.bio}
            onChange={handleChange}
            onBlur={handleBlur}
            placeholder="Tell us about yourself (10-500 characters)"
          />
          {isInvalid("bio") && (
            <div className="invalid-feedback">{errors.bio}</div>
          )}
        </div>

        {/* Terms — checkbox */}
        <div className="mb-3 form-check">
          <input
            type="checkbox"
            id="agreeToTerms"
            name="agreeToTerms"
            className={`form-check-input ${isInvalid("agreeToTerms") ? "is-invalid" : ""}`}
            checked={formData.agreeToTerms}
            onChange={handleChange}
            onBlur={handleBlur}
          />
          <label className="form-check-label" htmlFor="agreeToTerms">
            I agree to the terms and conditions
          </label>
          {isInvalid("agreeToTerms") && (
            <div className="invalid-feedback d-block">
              {errors.agreeToTerms}
            </div>
          )}
        </div>

        <button type="submit" className="btn btn-primary w-100">
          Submit
        </button>
      </form>
    </div>
  );
};

export default RegistrationForm;
