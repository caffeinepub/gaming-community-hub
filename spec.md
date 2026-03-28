# Gaming Community Hub

## Current State
Games Library page loads games from backend via `useGames()` hook. When the actor hasn't initialized yet, the query returns `[]` which triggers "No games found" empty state. Game detail modal shows cover image, rating, description, and stats only.

## Requested Changes (Diff)

### Add
- Local fallback game data in Games.tsx so games always show
- Buy Now / purchase button on each game card and in the game detail modal with price
- Stripe checkout integration
- Payment success and failure pages
- Stripe admin configuration panel

### Modify
- Games.tsx to use fallback hardcoded data when backend returns empty
- Game detail modal to include a buy button with price
- App.tsx to add /payment-success and /payment-failure routes

### Remove
- Nothing

## Implementation Plan
1. Add local GAMES_DATA fallback with prices in Games.tsx; merge with backend data when available
2. Add Buy Now button in GameCard and GameDetailModal
3. Implement useCreateCheckoutSession hook using Stripe component
4. Wire Stripe checkout in game purchase flow
5. Add PaymentSuccess and PaymentFailure pages
6. Add Stripe admin config panel (isStripeConfigured / setStripeConfiguration)
7. Route /payment-success and /payment-failure in App.tsx
