export default function convertAreaToSquareFeet(area: number): number {
  // Convert area from square meters to square feet
  const conversionFactor = 10.7639;
  return area * conversionFactor;
}
