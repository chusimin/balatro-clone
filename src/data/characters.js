export const CHARACTERS = [
  {
    id: 'joker',
    name: '小丑',
    role: '牌桌新手',
    rarity: '普通',
    emoji: '🃏',
    story: '一个刚踏入牌桌的新手，带着无穷的好奇心和一手未知的运气。',
    trophy: { current: 1, total: 200 },
    level: 2,
    attackSkill: { name: '出牌技能', level: 3, cooldown: '-2s' },
    supportSkill: { name: '辅助技能', level: 2, cooldown: '-2s' },
    equipment: [
      { id: 1, emoji: '🌭', unlocked: true, isNew: false },
      { id: 2, emoji: '🌭', unlocked: true, isNew: true },
      { id: 3, emoji: '➕', unlocked: true, isNew: true },
      { id: 4, emoji: null, unlocked: false, isNew: false },
      { id: 5, emoji: null, unlocked: false, isNew: false },
      { id: 6, emoji: null, unlocked: false, isNew: false },
      { id: 7, emoji: null, unlocked: false, isNew: false }
    ]
  }
]
