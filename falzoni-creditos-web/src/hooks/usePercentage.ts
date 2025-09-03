export const usePercentage = (value: number): string => {
  if (value === null || value === undefined) return '0%';
  const numValue = Number(value);
  if (isNaN(numValue)) return '0%';
  return `${numValue.toFixed(2)}%`;
};
