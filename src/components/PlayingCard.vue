<script setup>
import { computed } from 'vue'
import { getCardDisplay, getSuitSymbol } from '../utils/poker.js'

const props = defineProps({
  card: { type: Object, required: true },
  selected: { type: Boolean, default: false }
})

defineEmits(['click'])

const display = computed(() => getCardDisplay(props.card.rank))
const symbol = computed(() => getSuitSymbol(props.card.suit))
const isRed = computed(() => props.card.suit === 'hearts' || props.card.suit === 'diamonds')
</script>

<template>
  <button
    type="button"
    class="playing-card"
    :class="[isRed ? 'is-red' : 'is-black', { selected }]"
    @click="$emit('click')"
  >
    <span class="corner tl">
      <span class="rank">{{ display }}</span>
      <span class="suit">{{ symbol }}</span>
    </span>

    <span class="pip">{{ symbol }}</span>

    <span class="corner br">
      <span class="rank">{{ display }}</span>
      <span class="suit">{{ symbol }}</span>
    </span>
  </button>
</template>

<style scoped>
.playing-card {
  position: relative;
  width: 110px;
  height: 154px;
  border-radius: 12px;
  border: none;
  padding: 0;
  cursor: pointer;
  background:
    linear-gradient(145deg, #fff8ec 0%, #f0ead8 50%, #e8e0c8 100%);
  box-shadow:
    0 6px 0 rgba(0, 0, 0, 0.45),
    0 0 0 2px #2a1c33,
    inset 0 0 0 1px rgba(255, 209, 102, 0.35);
  transition: transform .15s ease, box-shadow .15s ease;
  font-family: Georgia, 'Times New Roman', serif;
  user-select: none;
  flex-shrink: 0;
}

.playing-card.is-red,
.playing-card.is-red .pip {
  color: #d6234a;
}
.playing-card.is-black,
.playing-card.is-black .pip {
  color: #2a1c33;
}

.playing-card:hover {
  transform: translateY(-8px) scale(1.04);
  box-shadow:
    0 12px 0 rgba(0, 0, 0, 0.45),
    0 0 0 2px #2a1c33,
    inset 0 0 0 1px rgba(255, 209, 102, 0.35),
    0 16px 28px rgba(0, 0, 0, 0.5);
}

.playing-card.selected {
  transform: translateY(-22px);
  box-shadow:
    0 18px 24px rgba(0, 0, 0, 0.45),
    0 0 0 2px #2a1c33,
    0 0 0 4px #ffd166,
    0 0 24px rgba(255, 209, 102, 0.55);
  z-index: 60;
}

.corner {
  position: absolute;
  display: flex;
  flex-direction: column;
  align-items: center;
  line-height: 1;
  font-weight: 900;
}
.corner.tl { top: 8px; left: 10px; }
.corner.br { bottom: 8px; right: 10px; transform: rotate(180deg); }
.corner .rank { font-size: 22px; }
.corner .suit { font-size: 18px; margin-top: 2px; }

.pip {
  position: absolute;
  inset: 0;
  display: grid;
  place-items: center;
  font-size: 78px;
  line-height: 1;
  opacity: 0.12;
}

@media (max-width: 640px) {
  .playing-card { width: 75px; height: 105px; }
  .corner .rank { font-size: 16px; }
  .corner .suit { font-size: 13px; }
  .pip { font-size: 52px; }
}
</style>
