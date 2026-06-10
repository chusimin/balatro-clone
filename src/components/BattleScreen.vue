<script setup>
import { computed } from 'vue'
import PlayingCard from './PlayingCard.vue'
import JokerCard from './JokerCard.vue'

const props = defineProps({
  hand: { type: Array, required: true },
  totalScore: { type: Number, required: true },
  handsLeft: { type: Number, required: true },
  targetScore: { type: Number, required: true },
  lastPlayedHand: { type: Object, default: null },
  lastScore: { type: Number, default: 0 },
  character: { type: Object, required: true },
  ownedJokers: { type: Array, default: () => [] },
  maxJokers: { type: Number, default: 5 },
  triggeringJokerIds: { type: Array, default: () => [] }
})

const emptySlots = computed(() =>
  Math.max(props.maxJokers - props.ownedJokers.length, 0)
)

const emit = defineEmits(['toggle-card', 'play'])

const selectedCount = computed(() => props.hand.filter((c) => c.selected).length)
const canPlay = computed(() => selectedCount.value === 5)
const progressPercent = computed(() =>
  Math.min((props.totalScore / props.targetScore) * 100, 100)
)
const progressComplete = computed(() => props.totalScore >= props.targetScore)

const lastHandLabel = computed(() => {
  if (!props.lastPlayedHand) return '—'
  return `${props.lastPlayedHand.name} (${props.lastScore})`
})

function onToggle(card) {
  emit('toggle-card', card.id)
}

function onPlay() {
  if (!canPlay.value) return
  emit('play')
}
</script>

<template>
  <div class="page">
    <!-- 顶部标题 -->
    <div class="title-row">
      <span class="title-emoji">🃏</span>
      <h1 class="screen-title">小丑牌</h1>
      <span class="character-badge" :title="character.name">{{ character.emoji }}</span>
    </div>

    <!-- HUD -->
    <div class="hud">
      <div class="panel blind-pill">
        <div class="icon">●</div>
        <div class="meta">
          <span class="name">🔵 小盲注</span>
          <span class="target-label">目标分</span>
          <span class="target-value">{{ targetScore }}</span>
        </div>
      </div>

      <div class="panel score-card">
        <div class="label">当前分</div>
        <div class="value">{{ totalScore }}</div>
        <div class="progress">
          <div
            class="fill"
            :class="{ complete: progressComplete }"
            :style="{ width: `${progressPercent}%` }"
          ></div>
        </div>
      </div>

      <div class="panel meta-card">
        <div class="item">
          <div class="l">剩余手数</div>
          <div class="v green">{{ handsLeft }}</div>
        </div>
        <div class="item">
          <div class="l">上一手</div>
          <div class="v small">{{ lastHandLabel }}</div>
        </div>
      </div>
    </div>

    <!-- Joker 槽栏 -->
    <div class="joker-bar">
      <div class="joker-bar-label">JOKERS · {{ ownedJokers.length }}/{{ maxJokers }}</div>
      <div class="joker-bar-row">
        <JokerCard
          v-for="(joker, idx) in ownedJokers"
          :key="`owned-${idx}-${joker.id}`"
          :joker="joker"
          :triggering="triggeringJokerIds.includes(joker.id)"
        />
        <JokerCard
          v-for="slot in emptySlots"
          :key="`empty-${slot}`"
          :empty="true"
        />
      </div>
    </div>

    <!-- 手牌区 -->
    <div class="hand-section">
      <div class="hand-head">
        <span class="hand-title">手牌</span>
        <span class="hand-count">已选 {{ selectedCount }} / 5 张</span>
      </div>
      <div class="hand-row">
        <div
          v-for="(card, idx) in hand"
          :key="card.id"
          class="card-wrap"
          :style="{ zIndex: card.selected ? 60 + idx : idx }"
        >
          <PlayingCard
            :card="card"
            :selected="card.selected"
            @click="onToggle(card)"
          />
        </div>
      </div>
    </div>

    <!-- 出牌按钮 -->
    <div class="action-row">
      <button
        type="button"
        class="btn-play"
        :disabled="!canPlay"
        @click="onPlay"
      >
        出牌 ({{ selectedCount }}/5)
      </button>
    </div>
  </div>
</template>

<style scoped>
.title-row {
  display: flex;
  align-items: center;
  justify-content: center;
  gap: 14px;
  margin-bottom: 18px;
}
.title-emoji { font-size: 32px; }
.title-row .screen-title { margin: 0; }
.character-badge {
  width: 44px; height: 44px;
  display: inline-grid;
  place-items: center;
  border-radius: 50%;
  background: linear-gradient(180deg, var(--panel-2), var(--panel));
  border: 2px solid var(--gold);
  box-shadow: 0 0 14px rgba(255,209,102,0.4);
  font-size: 24px;
}

.hand-section {
  margin-top: auto;
}
.hand-head {
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding: 0 4px;
  margin-bottom: 4px;
}
.hand-title {
  font-family: var(--pixel);
  font-size: 12px;
  color: var(--gold);
  letter-spacing: 2px;
}
.hand-count {
  font-family: var(--display);
  font-size: 20px;
  color: var(--text-dim);
}

.action-row {
  display: flex;
  justify-content: center;
  padding: 12px 0 24px;
}

.joker-bar {
  display: flex;
  flex-direction: column;
  gap: 6px;
  padding: 10px 12px 12px;
  background: linear-gradient(180deg, #1f1130 0%, #14091f 60%, #0a0414 100%);
  border: 2px solid var(--line);
  border-radius: 14px;
  align-self: flex-start;
  margin-bottom: 18px;
  box-shadow: 0 6px 12px rgba(0, 0, 0, 0.4);
}
.joker-bar-label {
  font-family: var(--pixel);
  font-size: 8px;
  color: var(--gold);
  letter-spacing: 2px;
  text-shadow: 1px 1px 0 #000;
}
.joker-bar-row {
  display: flex;
  gap: 8px;
  align-items: flex-end;
  flex-wrap: wrap;
}
</style>
