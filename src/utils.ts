export interface Criterion {
  label: string;
  met: boolean;
}

export const checkCriteria = (password: string): Criterion[] => {
  return [
    { label: "At least 6 characters", met: password.length >= 6 },
    { label: "Contains uppercase letter", met: /[A-Z]/.test(password) },
    { label: "Contains lowercase letter", met: /[a-z]/.test(password) },
    { label: "Contains a number", met: /\d/.test(password) },
    { label: "Contains special character", met: /[^A-Za-z0-9]/.test(password) },
  ];
};

export const calculateStrength = (password: string): number => {
  let strength = 0;
  if (password.length >= 6) strength++;
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength++;
  if (/\d/.test(password)) strength++;
  if (/[^a-zA-Z\d]/.test(password)) strength++;
  return strength;
};

export const getStrengthColor = (strength: number): string => {
  if (strength === 0) return "bg-red-500";
  if (strength === 1) return "bg-red-400";
  if (strength === 2) return "bg-yellow-500";
  if (strength === 3) return "bg-yellow-400";
  return "bg-green-500";
};

export const getStrengthText = (strength: number): string => {
  if (strength === 0) return "Very Weak";
  if (strength === 1) return "Weak";
  if (strength === 2) return "Fair";
  if (strength === 3) return "Good";
  return "Strong";
};