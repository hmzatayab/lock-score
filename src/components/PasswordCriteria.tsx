import React from "react";
import { Check, X } from "lucide-react";
import { checkCriteria } from "../utils";

export interface PasswordCriteriaProps {
  password: string;
}

export const PasswordCriteria: React.FC<PasswordCriteriaProps> = ({ password }) => {
  const criteria = checkCriteria(password);

  return (
    <div className="mt-2 space-y-1">
      {criteria.map((item) => (
        <div key={item.label} className="flex items-center text-xs">
          {item.met ? (
            <Check className="size-4 text-green-500 mr-2" />
          ) : (
            <X className="size-4 text-gray-500 mr-2" />
          )}
          <span className={item.met ? "text-green-500" : "text-gray-400"}>
            {item.label}
          </span>
        </div>
      ))}
    </div>
  );
};