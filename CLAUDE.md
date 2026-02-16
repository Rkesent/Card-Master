# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

## Project Overview

This is a Niuniu (牛牛) poker calculator web application. Niuniu is a Chinese card game where players select 5 cards (values 1-9, with 1 representing Ace) and the app calculates the score based on specific game rules.

## Development Commands

```bash
# Install dependencies
npm install

# Run development server (http://localhost:3000)
npm run dev

# Build for production
npm run build

# Preview production build
npm run preview
```

## Environment Setup

Set `GEMINI_API_KEY` in `.env.local` file before running the app.

## Architecture

### Core Game Logic ([utils/gameLogic.ts](utils/gameLogic.ts))

The `calculateScore` function implements the Niuniu scoring algorithm:
1. Finds 3 cards from the 5 selected that sum to exactly 10 or 20 (the "base")
2. If a valid base exists, sums the remaining 2 cards (the "point cards")
3. Scoring rules:
   - If point cards sum to 10 or 20: Grand Slam (10 points)
   - If point cards sum > 10: subtract 10 to get final score
   - Otherwise: use the sum as-is
4. If no valid base exists: score is 0 (no Niuniu)

The algorithm uses triple nested loops to check all possible 3-card combinations and returns the first valid base found.

### Component Structure

- **[App.tsx](App.tsx)**: Main component managing card selection state and UI layout. Uses React hooks (useState, useEffect) to track selected cards and automatically calculate results when 5 cards are selected.

- **[components/Card.tsx](components/Card.tsx)**: Renders individual card display with styling.

- **[components/ResultView.tsx](components/ResultView.tsx)**: Modal overlay showing calculation results with visual breakdown of base cards and point cards.

- **[components/FireworksCanvas.tsx](components/FireworksCanvas.tsx)**: Canvas-based fireworks animation for Grand Slam celebrations.

### Type Definitions ([types.ts](types.ts))

`CalculationResult` interface defines the structure returned by the scoring algorithm, including base cards, point cards, raw sum, final score, and Grand Slam status.

### Styling

Uses Tailwind CSS with inline classes. Theme is deep red/gold for Chinese New Year aesthetic. No separate CSS files.

### Build Configuration

- Vite dev server runs on port 3000 with host `0.0.0.0`
- Path alias `@/` resolves to project root
- Environment variables are injected via `process.env.GEMINI_API_KEY`
