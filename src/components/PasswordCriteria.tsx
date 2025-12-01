import React from "react";
import { Check, X } from "lucide-react";
import { checkCriteria } from "../utils";

export interface PasswordCriteriaProps {
  password: string;
}

const styles: Record<string, React.CSSProperties> = {
  container: {
    marginTop: "0.5rem",
    display: "flex",
    flexDirection: "column",
    gap: "0.25rem",
  },
  criteriaItem: {
    display: "flex",
    alignItems: "center",
    fontSize: "0.75rem",
  },
  iconBase: {
    width: "1rem",
    height: "1rem",
    marginRight: "0.5rem",
  },
  iconMet: {
    color: "rgb(34, 197, 94)",
  },
  iconNotMet: {
    color: "rgb(107, 114, 128)",
  },
  textMet: {
    color: "rgb(34, 197, 94)",
  },
  textNotMet: {
    color: "rgb(156, 163, 175)",
  },
};

export const PasswordCriteria: React.FC<PasswordCriteriaProps> = ({
  password,
}) => {
  const criteria = checkCriteria(password);

  return (
    <div style={styles.container} className="password-criteria-container">
      {criteria.map((item) => (
        <div
          key={item.label}
          style={styles.criteriaItem}
          className="criteria-item"
        >
          {item.met ? (
            <Check
              style={{ ...styles.iconBase, ...styles.iconMet }}
              className="criteria-icon"
            />
          ) : (
            <X
              style={{ ...styles.iconBase, ...styles.iconNotMet }}
              className="criteria-icon"
            />
          )}
          <span
            style={item.met ? styles.textMet : styles.textNotMet}
            className="criteria-label"
          >
            {item.label}
          </span>
        </div>
      ))}
    </div>
  );
};
