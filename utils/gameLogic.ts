import { CalculationResult } from '../types';

/**
 * Calculates the score based on the 5 cards provided.
 * Rules:
 * 1. Find 3 cards that sum to 10 or 20.
 * 2. If found, sum the remaining 2 cards.
 * 3. If remaining sum > 10, subtract 10.
 * 4. If remaining sum == 10 (or 20), it's a Grand Slam (10 points).
 */
export const calculateScore = (cards: number[]): CalculationResult => {
  if (cards.length !== 5) {
    return {
      hasBase: false,
      baseCards: [],
      pointCards: [],
      rawPointSum: 0,
      finalScore: 0,
      isGrandSlam: false,
    };
  }

  // Iterate through all combinations of 3 cards
  for (let i = 0; i < cards.length; i++) {
    for (let j = i + 1; j < cards.length; j++) {
      for (let k = j + 1; k < cards.length; k++) {
        const sum3 = cards[i] + cards[j] + cards[k];

        // Check base condition (Sum is 10 or 20)
        if (sum3 === 10 || sum3 === 20) {
          const baseIndices = [i, j, k];
          const baseCards = [cards[i], cards[j], cards[k]];
          
          // Identify the remaining 2 cards
          const pointCards = cards.filter((_, idx) => !baseIndices.includes(idx));
          
          const rawPointSum = pointCards.reduce((a, b) => a + b, 0);
          
          let finalScore = 0;
          let isGrandSlam = false;

          if (rawPointSum % 10 === 0) {
            // 10, 20 => Grand Slam
            finalScore = 10;
            isGrandSlam = true;
          } else {
            // Modulo arithmetic: > 10 subtract 10 is equivalent to taking the last digit
            // Example: 13 -> 3. 8 -> 8.
            finalScore = rawPointSum > 10 ? rawPointSum - 10 : rawPointSum;
          }

          return {
            hasBase: true,
            baseCards,
            pointCards,
            rawPointSum,
            finalScore,
            isGrandSlam,
          };
        }
      }
    }
  }

  // If loop finishes without returning, no base was found
  return {
    hasBase: false,
    baseCards: [],
    pointCards: cards,
    rawPointSum: 0,
    finalScore: 0,
    isGrandSlam: false,
  };
};
