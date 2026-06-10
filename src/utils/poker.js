export const SUITS = ['hearts', 'diamonds', 'clubs', 'spades']

export const HAND_TYPES = {
  HIGH_CARD: { name: '高牌', chips: 5, mult: 1 },
  PAIR: { name: '对子', chips: 10, mult: 2 },
  TWO_PAIR: { name: '两对', chips: 20, mult: 2 },
  THREE_KIND: { name: '三条', chips: 30, mult: 3 },
  STRAIGHT: { name: '顺子', chips: 30, mult: 4 },
  FLUSH: { name: '同花', chips: 35, mult: 4 },
  FULL_HOUSE: { name: '葫芦', chips: 40, mult: 4 },
  FOUR_KIND: { name: '四条', chips: 60, mult: 7 },
  STRAIGHT_FLUSH: { name: '同花顺', chips: 100, mult: 8 }
}

let nextId = 1

export function createDeck() {
  const deck = []
  nextId = 1
  for (const suit of SUITS) {
    for (let rank = 2; rank <= 14; rank++) {
      deck.push({ id: nextId++, suit, rank, selected: false })
    }
  }
  return shuffleDeck(deck)
}

export function shuffleDeck(deck) {
  const copy = deck.slice()
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[copy[i], copy[j]] = [copy[j], copy[i]]
  }
  return copy
}

export function getCardDisplay(rank) {
  if (rank === 11) return 'J'
  if (rank === 12) return 'Q'
  if (rank === 13) return 'K'
  if (rank === 14) return 'A'
  return String(rank)
}

export function getSuitSymbol(suit) {
  switch (suit) {
    case 'hearts':
      return '♥'
    case 'diamonds':
      return '♦'
    case 'clubs':
      return '♣'
    case 'spades':
      return '♠'
    default:
      return '?'
  }
}

export function getSuitColor(suit) {
  return suit === 'hearts' || suit === 'diamonds' ? 'text-rose-600' : 'text-slate-900'
}

export function getCardValue(rank) {
  if (rank >= 11 && rank <= 13) return 10
  if (rank === 14) return 11
  return rank
}

function isFlush(cards) {
  return cards.every((c) => c.suit === cards[0].suit)
}

function isStraight(cards) {
  const ranks = cards.map((c) => c.rank).sort((a, b) => a - b)
  const unique = [...new Set(ranks)]
  if (unique.length !== 5) return false

  const allConsecutive = unique.every((r, i) => i === 0 || r === unique[i - 1] + 1)
  if (allConsecutive) return true

  // A-2-3-4-5 (A 当作 1)
  if (unique.join(',') === '2,3,4,5,14') return true

  return false
}

function countByRank(cards) {
  const map = new Map()
  for (const c of cards) {
    map.set(c.rank, (map.get(c.rank) || 0) + 1)
  }
  return [...map.values()].sort((a, b) => b - a)
}

export function identifyHand(cards) {
  if (cards.length !== 5) return HAND_TYPES.HIGH_CARD

  const flush = isFlush(cards)
  const straight = isStraight(cards)
  const counts = countByRank(cards)

  if (flush && straight) return HAND_TYPES.STRAIGHT_FLUSH
  if (counts[0] === 4) return HAND_TYPES.FOUR_KIND
  if (counts[0] === 3 && counts[1] === 2) return HAND_TYPES.FULL_HOUSE
  if (flush) return HAND_TYPES.FLUSH
  if (straight) return HAND_TYPES.STRAIGHT
  if (counts[0] === 3) return HAND_TYPES.THREE_KIND
  if (counts[0] === 2 && counts[1] === 2) return HAND_TYPES.TWO_PAIR
  if (counts[0] === 2) return HAND_TYPES.PAIR
  return HAND_TYPES.HIGH_CARD
}
