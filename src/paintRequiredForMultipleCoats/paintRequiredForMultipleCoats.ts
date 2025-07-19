export default function paintRequiredForMultipleCoats(area: number, coveragePerLiter: number, coats: number): number {
  // Calculate the total paint needed for multiple coats
  return (area / coveragePerLiter) * coats;
}
