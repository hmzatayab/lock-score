import React from "react";
import { formatCount, FormatOptions } from "./utils";

export interface FormattedCountProps extends FormatOptions {
  value: number;
  as?: React.ElementType;
}

export const FormattedCount: React.FC<FormattedCountProps> = ({
  value,
  decimals,
  as: Component = "span",
}) => {
  const formattedString = formatCount(value, { decimals });

  return <Component title={value.toString()}>{formattedString}</Component>;
};

export { formatCount };
