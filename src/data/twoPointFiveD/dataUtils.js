export function normalizeValue(value, min, max) {
  if (max === min) {
    return 0.5;
  }

  return (value - min) / (max - min);
}

export function mapToHeight(
  value,
  minValue,
  maxValue,
  minHeight = 0.15,
  maxHeight = 2.5
) {
  const normalized = normalizeValue(
    value,
    minValue,
    maxValue
  );

  return (
    minHeight +
    normalized * (maxHeight - minHeight)
  );
}