import React from "react";
import { calculateStrength, getStrengthColor, getStrengthText } from "../utils";
import { PasswordCriteria } from "./PasswordCriteria";

export interface PasswordStrengthMeterProps {
  password: string;
  showCriteria?: boolean;
  className?: string;
}

export const PasswordStrengthMeter: React.FC<PasswordStrengthMeterProps> = ({
  password,
  showCriteria = true,
  className = "",
}) => {
  const strength = calculateStrength(password);

  return (
    <div className={`mt-2 ${className}`}>
      <div className="flex justify-between items-center mb-1">
        <span className="text-xs text-gray-400">Password strength</span>
        <span className="text-xs text-gray-400">{getStrengthText(strength)}</span>
      </div>

      <div className="flex space-x-1">
        {[...Array(4)].map((_, index) => (
          <div
            key={index}
            className={`h-1 w-1/4 rounded-full transition-colors duration-300 ${
              index < strength ? getStrengthColor(strength) : "bg-gray-600"
            }`}
          />
        ))}
      </div>

      {showCriteria && <PasswordCriteria password={password} />}
    </div>
  );
};
