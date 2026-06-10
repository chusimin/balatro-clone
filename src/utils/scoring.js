import { getCardValue } from './poker.js'

export function calculateScore(cards, handType, jokers = []) {
  const state = {
    chips: handType.chips,
    mult: handType.mult,
    jokerCount: jokers.length
  }

  cards.forEach((card) => {
    state.chips += getCardValue(card.rank)
  })

  const triggered = []
  jokers.forEach((joker) => {
    if (typeof joker.effect === 'function') {
      const before = { chips: state.chips, mult: state.mult }
      joker.effect(cards, handType, state)
      if (state.chips !== before.chips || state.mult !== before.mult) {
        triggered.push(joker.id)
      }
    }
  })

  return {
    score: state.chips * state.mult,
    chips: state.chips,
    mult: state.mult,
    triggered
  }
}
