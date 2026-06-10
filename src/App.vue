<script setup>
import { ref } from 'vue'
import CharacterSelect from './components/CharacterSelect.vue'
import BattleScreen from './components/BattleScreen.vue'
import EndScreen from './components/EndScreen.vue'
import { CHARACTERS } from './data/characters.js'
import { createDeck, identifyHand } from './utils/poker.js'
import { calculateScore } from './utils/scoring.js'
import { getRandomJoker } from './config/jokers.js'

const HAND_SIZE = 8
const STARTING_HANDS = 4
const TARGET_SCORE = 500
const MAX_JOKERS = 5
const STARTING_JOKERS = 3

const screen = ref('select')
const character = ref(CHARACTERS[0])

const deck = ref([])
const hand = ref([])
const playedCards = ref([])
const totalScore = ref(0)
const handsLeft = ref(STARTING_HANDS)
const lastPlayedHand = ref(null)
const lastScore = ref(0)
const gameOver = ref(false)
const gameWon = ref(false)

const ownedJokers = ref([])
const triggeringJokerIds = ref([])
let triggerTimer = null

const toastMessage = ref('')
const toastType = ref('info')
const showToast = ref(false)
let toastTimer = null

function showToastMessage(message, type = 'info') {
  toastMessage.value = message
  toastType.value = type
  showToast.value = true
  if (toastTimer) clearTimeout(toastTimer)
  toastTimer = setTimeout(() => {
    showToast.value = false
  }, 2000)
}

function startBattle() {
  deck.value = createDeck()
  hand.value = deck.value.splice(0, HAND_SIZE).map((c) => ({ ...c, selected: false }))
  playedCards.value = []
  totalScore.value = 0
  handsLeft.value = STARTING_HANDS
  lastPlayedHand.value = null
  lastScore.value = 0
  gameOver.value = false
  gameWon.value = false

  ownedJokers.value = []
  for (let i = 0; i < STARTING_JOKERS; i++) {
    ownedJokers.value.push(getRandomJoker())
  }
  triggeringJokerIds.value = []

  screen.value = 'battle'
}

function toggleCard(cardId) {
  const card = hand.value.find((c) => c.id === cardId)
  if (!card) return
  if (!card.selected && hand.value.filter((c) => c.selected).length >= 5) {
    showToastMessage('最多只能选择 5 张牌', 'warning')
    return
  }
  card.selected = !card.selected
}

function play() {
  const selected = hand.value.filter((c) => c.selected)
  if (selected.length !== 5) return

  const handType = identifyHand(selected)
  const { score, triggered } = calculateScore(selected, handType, ownedJokers.value)

  playedCards.value = selected.map((c) => ({ ...c, selected: false }))
  lastPlayedHand.value = handType
  lastScore.value = score
  totalScore.value += score
  handsLeft.value -= 1

  hand.value = hand.value.filter((c) => !c.selected)
  const refill = deck.value.splice(0, 5).map((c) => ({ ...c, selected: false }))
  hand.value.push(...refill)

  triggeringJokerIds.value = triggered
  if (triggerTimer) clearTimeout(triggerTimer)
  triggerTimer = setTimeout(() => {
    triggeringJokerIds.value = []
  }, 800)

  showToastMessage(`${handType.name} +${score} 分！`, 'success')

  if (totalScore.value >= TARGET_SCORE) {
    gameWon.value = true
    gameOver.value = true
    screen.value = 'end'
  } else if (handsLeft.value === 0) {
    gameWon.value = false
    gameOver.value = true
    screen.value = 'end'
  }
}

function restart() {
  startBattle()
}
</script>

<template>
  <Transition name="fade" mode="out-in">
    <CharacterSelect v-if="screen === 'select'" key="select" @select="startBattle" />
    <BattleScreen
      v-else-if="screen === 'battle'"
      key="battle"
      :hand="hand"
      :total-score="totalScore"
      :hands-left="handsLeft"
      :target-score="TARGET_SCORE"
      :last-played-hand="lastPlayedHand"
      :last-score="lastScore"
      :character="character"
      :owned-jokers="ownedJokers"
      :max-jokers="MAX_JOKERS"
      :triggering-joker-ids="triggeringJokerIds"
      @toggle-card="toggleCard"
      @play="play"
    />
    <EndScreen
      v-else-if="screen === 'end'"
      key="end"
      :game-won="gameWon"
      :total-score="totalScore"
      :target-score="TARGET_SCORE"
      @restart="restart"
    />
  </Transition>

  <Transition name="toast">
    <div v-if="showToast" class="toast-bar" :class="`toast--${toastType}`">
      {{ toastMessage }}
    </div>
  </Transition>
</template>
