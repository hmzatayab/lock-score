import React from "react";
import { calculateStrength, getStrengthColor, getStrengthText } from "../utils";
import { PasswordCriteria } from "./PasswordCriteria";

export interface PasswordStrengthMeterProps {
  password: string;
  showCriteria?: boolean;
  className?: string;
}

const getBarColorStyle = (
  strength: number,
  index: number
): React.CSSProperties => {
  if (index < strength) {
    const colorMap: { [key: number]: string } = {
      1: "red",
      2: "orange",
      3: "yellowgreen",
      4: "green",
    };

    return {
      backgroundColor: colorMap[strength] || "gray",
    };
  }
  return {
    backgroundColor: "rgb(75, 85, 99)",
  };
};

const styles = {
  container: {
    marginTop: "0.5rem",
  },
  header: {
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: "0.25rem",
  },
  headerText: {
    fontSize: "0.75rem",
    color: "rgb(156, 163, 175)",
  },
  meterBarContainer: {
    display: "flex",
    gap: "0.25rem",
  },
  meterBar: {
    height: "0.25rem",
    width: "25%",
    borderRadius: "9999px",
    transition: "background-color 0.3s ease",
  },
};

export const PasswordStrengthMeter: React.FC<PasswordStrengthMeterProps> = ({
  password,
  showCriteria = true,
  className = "",
}) => {
  const strength = calculateStrength(password);

  return (
    <div
      style={styles.container}
      className={`password-strength-meter-container ${className}`}
    >
      <div style={styles.header}>
        <span style={styles.headerText}>Password strength</span>
        <span style={styles.headerText}>{getStrengthText(strength)}</span>
      </div>

      <div style={styles.meterBarContainer}>
        {[...Array(4)].map((_, index) => (
          <div
            key={index}
            style={{
              ...styles.meterBar,
              ...getBarColorStyle(strength, index),
            }}
            className="meter-bar"
          />
        ))}
      </div>

      {showCriteria && <PasswordCriteria password={password} />}
    </div>
  );
};
