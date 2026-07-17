export const NAME_REGEX = /^[A-Za-z]+(?:\s[A-Za-z]+)*$/;
export const EMAIL_REGEX = /^[a-zA-Z0-9._%+-]+@[a-zA-Z0-9.-]+\.[a-zA-Z]{2,}$/;
export const USERNAME_REGEX = /^[a-zA-Z0-9_]{3,20}$/;
export const PASSWORD_REGEX =
  /^(?=.*[a-z])(?=.*[A-Z])(?=.*\d)(?=.*[@$!%*?&#^()_+=-])[A-Za-z\d@$!%*?&#^()_+=-]{8,}$/;
export const PHONE_REGEX = /^(\+\d{1,3}[- ]?)?[6-9]\d{9}$/;
export const NUMERIC_REGEX = /^[0-9]+$/;
