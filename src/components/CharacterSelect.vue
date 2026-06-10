<script setup>
import { CHARACTERS } from '../data/characters.js'

defineEmits(['select'])

const character = CHARACTERS[0]

function noop(label) {
  // eslint-disable-next-line no-console
  console.log(`[decoration] ${label} clicked`)
}
</script>

<template>
  <div class="page">
    <!-- 顶栏 -->
    <div class="topbar">
      <div class="left">
        <button type="button" class="btn-ghost back" @click="noop('back')">←</button>
        <h1 class="screen-title">角色选择</h1>
      </div>
      <div class="right">
        <span class="chip gold">🏆 1,500</span>
        <span class="chip blue">🪙 1,500</span>
        <span class="chip purple">💗 1,500</span>
      </div>
    </div>

    <!-- 三栏 -->
    <div class="grid">
      <!-- 左：角色简介 -->
      <div class="panel info-panel">
        <h2 class="char-name">{{ character.name }}</h2>
        <div class="char-role">{{ character.role }}</div>
        <div class="rarity">稀有度：{{ character.rarity }}</div>
        <p class="story">{{ character.story }}</p>

        <div class="trophy">
          <div class="trophy-head">
            <span class="trophy-label">奖杯等级</span>
            <span class="trophy-value">🏆 {{ character.trophy.current }} / {{ character.trophy.total }}</span>
          </div>
          <div class="progress">
            <div
              class="fill"
              :style="{ width: `${(character.trophy.current / character.trophy.total) * 100}%` }"
            ></div>
          </div>
        </div>
      </div>

      <!-- 中：角色立绘 -->
      <div class="portrait-wrap">
        <div class="portrait-glow"></div>
        <div class="portrait">
          <span class="emoji">{{ character.emoji }}</span>
        </div>
        <div class="arrows">
          <span>↑</span>
          <span>↑</span>
          <span>↑</span>
        </div>
      </div>

      <!-- 右：等级与装备 -->
      <div class="panel skill-panel">
        <div class="level-head">Level {{ character.level }}</div>

        <div class="skill-block">
          <div class="skill-title">{{ character.attackSkill.name }} Lv.{{ character.attackSkill.level }}</div>
          <div class="skill-row">
            <span class="l">冷却</span>
            <span class="v">{{ character.attackSkill.cooldown }} (-1s)</span>
          </div>
        </div>

        <div class="skill-block">
          <div class="skill-title">{{ character.supportSkill.name }} Lv.{{ character.supportSkill.level }}</div>
          <div class="skill-row">
            <span class="l">冷却</span>
            <span class="v">{{ character.supportSkill.cooldown }} (-1s)</span>
          </div>
        </div>

        <div class="equipment">
          <div class="equipment-head">
            <span>装备槽</span>
            <span class="plus">(+1 slot)</span>
          </div>
          <div class="slots">
            <div
              v-for="slot in character.equipment"
              :key="slot.id"
              class="slot"
              :class="{ locked: !slot.unlocked }"
            >
              <span v-if="slot.unlocked" class="slot-emoji">{{ slot.emoji }}</span>
              <span v-else class="lock">🔒</span>
              <span v-if="slot.isNew" class="new-tag">New</span>
            </div>
          </div>
        </div>
      </div>
    </div>

    <!-- 底部按钮 -->
    <div class="footer">
      <button type="button" class="btn-ghost wide" @click="noop('customize')">🐣 Customize</button>
      <button type="button" class="btn-warn cta" @click="$emit('select')">选择</button>
      <button type="button" class="btn-ghost wide upgrade" @click="noop('upgrade')">
        <span>✨ 升级</span>
        <span class="upgrade-cost">💗 120 · 🪙 1,120</span>
      </button>
    </div>
  </div>
</template>

<style scoped>
.topbar {
  display: flex;
  justify-content: space-between;
  align-items: center;
  gap: 12px;
  margin-bottom: 20px;
  flex-wrap: wrap;
}
.topbar .left { display: flex; align-items: center; gap: 14px; }
.topbar .right { display: flex; gap: 8px; flex-wrap: wrap; }
.topbar .screen-title { margin: 0; font-size: 22px; letter-spacing: 3px; }
.back { padding: 8px 14px; font-size: 14px; }

.grid {
  display: grid;
  grid-template-columns: 1fr 1.2fr 1fr;
  gap: 18px;
  flex: 1;
}

.info-panel, .skill-panel {
  padding: 22px;
}

.char-name {
  margin: 0;
  font-family: var(--pixel);
  font-size: 22px;
  color: var(--gold);
  letter-spacing: 2px;
  text-shadow: 0 2px 0 #6b3fa0;
}
.char-role {
  margin-top: 6px;
  font-family: var(--display);
  font-size: 20px;
  color: var(--mult);
}
.rarity {
  display: inline-block;
  margin-top: 12px;
  padding: 4px 10px;
  border-radius: 999px;
  background: rgba(179,136,255,.15);
  color: var(--purple);
  border: 1px solid rgba(179,136,255,.3);
  font-family: var(--pixel);
  font-size: 9px;
  letter-spacing: 1px;
}
.story {
  margin-top: 14px;
  font-family: var(--display);
  font-size: 18px;
  color: var(--text-dim);
  line-height: 1.4;
}

.trophy { margin-top: 18px; }
.trophy-head {
  display: flex;
  justify-content: space-between;
  align-items: baseline;
  margin-bottom: 6px;
}
.trophy-label { font-family: var(--pixel); font-size: 9px; color: var(--text-dim); letter-spacing: 1px; }
.trophy-value { font-family: var(--display); font-size: 18px; color: var(--gold); }

.portrait-wrap {
  position: relative;
  display: flex;
  align-items: center;
  justify-content: center;
  min-height: 320px;
}
.portrait-glow {
  position: absolute;
  width: 320px;
  height: 320px;
  border-radius: 50%;
  background: radial-gradient(circle, rgba(255,209,102,0.35), transparent 60%);
  filter: blur(40px);
  pointer-events: none;
}
.portrait {
  position: relative;
  width: 240px;
  height: 240px;
  border-radius: 50%;
  background: radial-gradient(circle at 35% 30%, var(--panel-3), var(--panel));
  border: 4px solid var(--gold);
  box-shadow:
    0 0 40px rgba(255,209,102,0.4),
    inset 0 0 30px rgba(0,0,0,0.4);
  display: grid;
  place-items: center;
}
.portrait .emoji { font-size: 120px; filter: drop-shadow(0 8px 0 rgba(0,0,0,0.4)); }
.arrows {
  position: absolute;
  top: 10%;
  display: flex;
  gap: 18px;
  color: var(--gold);
  opacity: 0.7;
  font-size: 28px;
  pointer-events: none;
  animation: bob 1.8s ease-in-out infinite;
}
@keyframes bob {
  0%, 100% { transform: translateY(0); }
  50%      { transform: translateY(-8px); }
}

.level-head {
  font-family: var(--pixel);
  font-size: 16px;
  color: var(--gold);
  letter-spacing: 2px;
  margin-bottom: 16px;
}
.skill-block { margin-bottom: 14px; }
.skill-title {
  font-family: var(--pixel);
  font-size: 11px;
  color: var(--text);
  letter-spacing: 1px;
}
.skill-row {
  margin-top: 6px;
  padding: 8px 12px;
  background: rgba(0,0,0,0.3);
  border: 1px solid var(--line);
  border-radius: 10px;
  display: flex;
  justify-content: space-between;
  align-items: center;
}
.skill-row .l { font-family: var(--pixel); font-size: 9px; color: var(--text-dim); }
.skill-row .v { font-family: var(--display); font-size: 18px; color: var(--gold); }

.equipment { margin-top: 18px; }
.equipment-head {
  display: flex;
  align-items: center;
  gap: 8px;
  margin-bottom: 10px;
  font-family: var(--pixel);
  font-size: 11px;
  color: var(--text);
  letter-spacing: 1px;
}
.equipment-head .plus { color: var(--green); font-size: 10px; }
.slots {
  display: grid;
  grid-template-columns: repeat(4, 1fr);
  gap: 8px;
}
.slot {
  position: relative;
  aspect-ratio: 1;
  border-radius: 10px;
  background: linear-gradient(180deg, var(--panel-2), var(--panel));
  border: 2px solid var(--line);
  display: grid;
  place-items: center;
  font-size: 20px;
}
.slot.locked {
  background: repeating-linear-gradient(45deg, rgba(255,255,255,.04) 0 6px, rgba(255,255,255,.08) 6px 12px);
  border-style: dashed;
}
.slot .lock { color: var(--muted); font-size: 18px; }
.new-tag {
  position: absolute;
  top: -6px; right: -4px;
  background: var(--red);
  color: #fff;
  font-family: var(--pixel);
  font-size: 7px;
  padding: 2px 6px;
  border-radius: 999px;
  border: 1.5px solid #1a1024;
}

.footer {
  display: grid;
  grid-template-columns: 1fr auto 1fr;
  gap: 16px;
  align-items: center;
  margin-top: 20px;
  padding-bottom: 12px;
}
.footer .wide { padding: 14px 18px; width: 100%; }
.footer .cta {
  min-width: 240px;
  padding: 18px 40px;
  font-size: 15px;
}
.upgrade {
  display: flex !important;
  flex-direction: column;
  gap: 4px;
  align-items: center;
}
.upgrade-cost { font-family: var(--display); font-size: 14px; color: var(--gold); }

@media (max-width: 980px) {
  .grid { grid-template-columns: 1fr; }
  .portrait-wrap { min-height: 260px; }
  .portrait { width: 200px; height: 200px; }
  .portrait .emoji { font-size: 92px; }
  .footer { grid-template-columns: 1fr; }
}
</style>
