/**
 * Format angka dengan koma sebagai pemisah desimal sesuai bahasa Indonesia.
 * Contoh: 3.4 -> "3,4"
 */
export function formatCommaDecimal(value: number, decimals = 1): string {
  return value.toFixed(decimals).replace(".", ",");
}

/**
 * Format nilai SHAP dengan tanda + atau - dan koma desimal.
 * Contoh: 0.41 -> "+0,4", -0.23 -> "-0,2"
 */
export function formatSignedComma(value: number, decimals = 1): string {
  const rounded = Number(value.toFixed(decimals));
  const formatted = Math.abs(rounded).toFixed(decimals).replace(".", ",");
  if (rounded > 0) return `+${formatted}`;
  if (rounded < 0) return `-${formatted}`;
  return formatted;
}
