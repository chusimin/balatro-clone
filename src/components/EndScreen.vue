<script setup>
defineProps({
  gameWon: { type: Boolean, required: true },
  totalScore: { type: Number, required: true },
  targetScore: { type: Number, required: true }
})

defineEmits(['restart'])
</script>

<template>
  <div class="page end-page">
    <div class="end-panel" :class="gameWon ? 'won' : 'lost'">
      <div class="title">
        {{ gameWon ? '🎉 通关' : '💀 失败' }}
      </div>
      <div class="sub">
        {{ gameWon ? '击败本局盲注' : '你未能击败盲注' }}
      </div>

      <div class="stats">
        <div class="item">
          <div class="l">最终得分</div>
          <div class="v gold">{{ totalScore }}</div>
        </div>
        <div class="item">
          <div class="l">目标得分</div>
          <div class="v" :class="gameWon ? 'gold' : 'red'">{{ targetScore }}</div>
        </div>
      </div>

      <div class="line">最终得分：<span>{{ totalScore }}</span></div>
      <div class="line">目标得分：<span>{{ targetScore }}</span></div>

      <button type="button" class="btn-warn restart" @click="$emit('restart')">重新开始</button>
    </div>
  </div>
</template>

<style scoped>
.end-page {
  display: flex;
  align-items: center;
  justify-content: center;
}

.line {
  font-family: var(--display);
  font-size: 22px;
  color: var(--text);
  margin: 6px 0;
}
.line span {
  color: var(--gold);
  margin-left: 6px;
}

.restart {
  margin-top: 20px;
  min-width: 220px;
}
</style>
