export interface FormatOptions {
  decimals?: number;
}

export function formatCount(
  count: number,
  options: FormatOptions = {}
): string {
  const { decimals = 1 } = options;

  const sign = count < 0 ? "-" : "";
  const absoluteCount = Math.abs(count);

  const formatNumber = (value: number, suffix: string): string => {
    const formatted = value
      .toFixed(decimals)
      .replace(new RegExp(`\\.${"0".repeat(decimals)}$`), "");

    return `${sign}${formatted}${suffix}`;
  };

  if (absoluteCount >= 1_000_000_000_000) {
    return formatNumber(absoluteCount / 1_000_000_000_000, "T");
  }

  if (absoluteCount >= 1_000_000_000) {
    return formatNumber(absoluteCount / 1_000_000_000, "B");
  }

  if (absoluteCount >= 1_000_000) {
    return formatNumber(absoluteCount / 1_000_000, "M");
  }

  if (absoluteCount >= 1_000) {
    return formatNumber(absoluteCount / 1_000, "K");
  }

  return count.toString();
}
