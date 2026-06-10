<script setup>
import { computed } from 'vue'
import { getRarityColor } from '../config/jokers.js'

const props = defineProps({
  joker: { type: Object, default: null },
  empty: { type: Boolean, default: false },
  triggering: { type: Boolean, default: false }
})

const rarityColor = computed(() =>
  props.joker ? getRarityColor(props.joker.rarity) : '#6cb4d3'
)

const artGlyphMap = {
  'jimbo': '🃏',
  'suit-diamond': '♦',
  'suit-heart': '♥',
  'smile': '😄',
  'wink': '🤪',
  'fish': '🐟',
  'half': '½',
  'book': '📖'
}

function artGlyph(art) {
  return artGlyphMap[art] || '?'
}

function artColor(art) {
  if (art === 'suit-heart' || art === 'suit-diamond') return '#d6234a'
  return '#2a1c33'
}
</script>

<template>
  <div v-if="empty" class="joker-card empty">
    <div class="empty-plus">+</div>
    <div class="empty-label">空槽</div>
  </div>

  <div
    v-else
    class="joker-card"
    :class="[`rarity-${joker.rarity}`, { triggering }]"
    :style="{ '--rarity': rarityColor }"
  >
    <div class="card-name-band">
      <div class="card-name">{{ joker.name }}</div>
    </div>

    <div class="card-art">
      <span class="art-glyph" :style="{ color: artColor(joker.art) }">{{ artGlyph(joker.art) }}</span>
    </div>

    <div class="card-desc-band">
      <div class="card-desc">{{ joker.description }}</div>
    </div>

    <div class="card-corner card-corner-tl"></div>
    <div class="card-corner card-corner-tr"></div>
    <div class="card-corner card-corner-bl"></div>
    <div class="card-corner card-corner-br"></div>
  </div>
</template>

<style scoped>
.joker-card {
  position: relative;
  width: 86px;
  height: 116px;
  background: linear-gradient(180deg, #f7e9c4 0%, #e9d6a4 50%, #d6bd84 100%);
  border: 2px solid #1a0f24;
  border-radius: 8px;
  box-shadow:
    inset 0 0 0 2px var(--rarity, #6cb4d3),
    0 4px 0 rgba(0, 0, 0, 0.55);
  font-family: 'Press Start 2P', monospace;
  flex-shrink: 0;
}

.card-name-band {
  position: absolute;
  top: 6px;
  left: 6px;
  right: 6px;
  height: 18px;
  background: linear-gradient(180deg, #2a1a3f, #160a23);
  border-radius: 2px;
  display: flex;
  align-items: center;
  justify-content: center;
  padding: 0 2px;
}
.card-name {
  font-size: 6px;
  color: #ffd166;
  letter-spacing: 0.4px;
  text-shadow: 1px 1px 0 #000;
  white-space: nowrap;
  overflow: hidden;
  text-overflow: clip;
}

.card-art {
  position: absolute;
  top: 26px;
  left: 6px;
  right: 6px;
  height: 56px;
  background: radial-gradient(ellipse at center, #fff8e1 0%, #f0e2b8 70%, #d6bd84 100%);
  border-radius: 3px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.art-glyph {
  font-size: 36px;
  line-height: 1;
}

.card-desc-band {
  position: absolute;
  bottom: 6px;
  left: 6px;
  right: 6px;
  height: 24px;
  background: linear-gradient(180deg, #fff8e1, #f0e2b8);
  border-radius: 2px;
  padding: 1px 3px;
  display: flex;
  align-items: center;
  justify-content: center;
}
.card-desc {
  font-family: 'VT323', monospace;
  font-size: 9px;
  color: #1a0f24;
  text-align: center;
  line-height: 1.05;
}

.card-corner {
  position: absolute;
  width: 0;
  height: 0;
}
.card-corner-tl {
  top: 0;
  left: 0;
  border-top: 8px solid var(--rarity);
  border-right: 8px solid transparent;
}
.card-corner-tr {
  top: 0;
  right: 0;
  border-top: 8px solid var(--rarity);
  border-left: 8px solid transparent;
}
.card-corner-bl {
  bottom: 0;
  left: 0;
  border-bottom: 8px solid var(--rarity);
  border-right: 8px solid transparent;
}
.card-corner-br {
  bottom: 0;
  right: 0;
  border-bottom: 8px solid var(--rarity);
  border-left: 8px solid transparent;
}

.joker-card.triggering {
  transform: translateY(-6px) scale(1.05);
  filter: drop-shadow(0 0 10px #ffd166);
  transition: all 0.2s ease;
}

.joker-card.empty {
  background: repeating-linear-gradient(
    45deg,
    rgba(255, 255, 255, 0.04) 0 6px,
    rgba(255, 255, 255, 0.08) 6px 12px
  );
  border: 2px dashed rgba(255, 255, 255, 0.18);
  display: flex;
  flex-direction: column;
  align-items: center;
  justify-content: center;
  gap: 4px;
  box-shadow: none;
}
.empty-plus {
  font-size: 18px;
  color: rgba(255, 255, 255, 0.25);
}
.empty-label {
  font-size: 6px;
  color: rgba(255, 255, 255, 0.35);
  letter-spacing: 1px;
}
</style>
