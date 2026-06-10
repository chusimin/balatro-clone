export const JOKERS = {
  JOKER: {
    id: 'joker',
    name: '小丑',
    description: '+4 倍率',
    price: 2,
    rarity: 'common',
    art: 'jimbo',
    effect: (cards, handType, state) => {
      state.mult += 4
    }
  },
  GREEDY_JOKER: {
    id: 'greedy_joker',
    name: '贪婪小丑',
    description: '已打出的 ♦ 牌每张 +3 倍率',
    price: 5,
    rarity: 'common',
    art: 'suit-diamond',
    effect: (cards, handType, state) => {
      const count = cards.filter((c) => c.suit === 'diamonds').length
      state.mult += count * 3
    }
  },
  LUSTY_JOKER: {
    id: 'lusty_joker',
    name: '色欲小丑',
    description: '已打出的 ♥ 牌每张 +3 倍率',
    price: 5,
    rarity: 'common',
    art: 'suit-heart',
    effect: (cards, handType, state) => {
      const count = cards.filter((c) => c.suit === 'hearts').length
      state.mult += count * 3
    }
  },
  JOLLY_JOKER: {
    id: 'jolly_joker',
    name: '欢乐小丑',
    description: '当牌组含「对子」时 +8 倍率',
    price: 3,
    rarity: 'common',
    art: 'smile',
    effect: (cards, handType, state) => {
      if (['对子', '两对', '三条', '葫芦', '四条'].includes(handType.name)) {
        state.mult += 8
      }
    }
  },
  ZANY_JOKER: {
    id: 'zany_joker',
    name: '滑稽小丑',
    description: '当牌组含「三条」时 +12 倍率',
    price: 4,
    rarity: 'common',
    art: 'wink',
    effect: (cards, handType, state) => {
      if (['三条', '葫芦', '四条'].includes(handType.name)) {
        state.mult += 12
      }
    }
  },
  DROLL_JOKER: {
    id: 'droll_joker',
    name: '诙谐小丑',
    description: '当牌组含「同花」时 +10 倍率',
    price: 4,
    rarity: 'common',
    art: 'fish',
    effect: (cards, handType, state) => {
      if (['同花', '同花顺'].includes(handType.name)) {
        state.mult += 10
      }
    }
  },
  HALF_JOKER: {
    id: 'half_joker',
    name: '半身小丑',
    description: '出牌不超过 3 张时 +20 倍率',
    price: 5,
    rarity: 'uncommon',
    art: 'half',
    effect: (cards, handType, state) => {
      if (cards.length <= 3) state.mult += 20
    }
  },
  SCHOLAR: {
    id: 'scholar',
    name: '学者',
    description: '已打出的 A 每张 +20 筹码 +4 倍率',
    price: 4,
    rarity: 'uncommon',
    art: 'book',
    effect: (cards, handType, state) => {
      const count = cards.filter((c) => c.rank === 14).length
      state.chips += count * 20
      state.mult += count * 4
    }
  }
}

export function getRandomJoker() {
  const list = Object.values(JOKERS)
  return { ...list[Math.floor(Math.random() * list.length)] }
}

export function getRarityColor(rarity) {
  const colors = {
    common: '#6cb4d3',
    uncommon: '#5bc97a',
    rare: '#e34b6f',
    legendary: '#b577ff'
  }
  return colors[rarity] || colors.common
}

export function getRarityLabel(rarity) {
  const labels = { common: '普通', uncommon: '罕见', rare: '稀有', legendary: '传说' }
  return labels[rarity] || '普通'
}
