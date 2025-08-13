export default function paintRequiredCalculator(
  width: number,
  height: number,
  numCopies: number,
  coveragePerLiter: number
): number {
  if (coveragePerLiter <= 0) {
    throw new Error('Coverage per liter must be greater than 0');
  }
  if (numCopies < 0 || width <= 0 || height <= 0) {
    throw new Error('Width, height, and copies must be positive');
  }

  const paintedAreaPerCopy = (width * height) / 3;
  const totalPaintedArea = paintedAreaPerCopy * numCopies;
  return totalPaintedArea / coveragePerLiter;
}
