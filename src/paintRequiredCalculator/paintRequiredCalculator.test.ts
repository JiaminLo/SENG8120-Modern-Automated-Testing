import paintRequiredCalculator from './paintRequiredCalculator';

describe('paintRequiredCalculator', () => {
  it('should calculate paint needed for a single copy', () => {
    // Rectangle: 3m x 2m, coverage: 10 m²/L
    expect(paintRequiredCalculator(3, 2, 1, 10)).toBeCloseTo(0.2);
  });

  it('should calculate paint needed for multiple copies', () => {
    // Same rectangle, 5000 copies, coverage: 10 m²/L
    expect(paintRequiredCalculator(3, 2, 5000, 10)).toBe(1000);
  });

  it('should handle non-integer coverage per liter', () => {
    // Rectangle: 6m x 3m, 2 copies, coverage: 8.5 m²/L
    expect(paintRequiredCalculator(6, 3, 2, 8.5)).toBeCloseTo(1.4118, 4);
  });

  it('should return 0 when copies = 0', () => {
    expect(paintRequiredCalculator(5, 4, 0, 10)).toBe(0);
  });

  it('should throw error for invalid coverage', () => {
    expect(() => paintRequiredCalculator(3, 2, 1, 0)).toThrow();
    expect(() => paintRequiredCalculator(3, 2, 1, -5)).toThrow();
  });
});
