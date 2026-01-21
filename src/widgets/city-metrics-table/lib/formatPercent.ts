export const formatPercent = (value: number) => {
  if (!Number.isFinite(value)) return "";
  const formattedValue = `${Math.round(value)}%`;
  return formattedValue;
};
