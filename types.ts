export type CardValue = 1 | 2 | 3 | 4 | 5 | 6 | 7 | 8 | 9;

export interface CalculationResult {
  hasBase: boolean;
  baseCards: number[]; // The 3 cards summing to 10 or 20
  pointCards: number[]; // The remaining 2 cards
  rawPointSum: number;
  finalScore: number; // 0 (Fail) to 10 (Grand Slam)
  isGrandSlam: boolean;
}
