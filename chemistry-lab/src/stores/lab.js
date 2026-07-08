import { defineStore } from 'pinia'

export const useLabStore = defineStore('lab', {
  state: () => ({
    ph: 7,
    temperature: 22,
    liquidLevel: 60,
    hasIndicator: false,
    hasAcid: false,
    hasBase: false,
    status: 'Idle - add a chemical to begin',
    reaction: 'none',
  }),
  actions: {
    addHCl() {
      this.ph = Math.max(1, this.ph - 2)
      this.hasAcid = true
      this.liquidLevel = Math.min(95, this.liquidLevel + 8)
      this.status = 'Added hydrochloric acid - pH decreased'
      this.checkReaction()
    },
    addNaOH() {
      this.ph = Math.min(14, this.ph + 2)
      this.hasBase = true
      this.liquidLevel = Math.min(95, this.liquidLevel + 8)
      this.status = 'Added sodium hydroxide - pH increased'
      this.checkReaction()
    },
    addIndicator() {
      this.hasIndicator = true
      this.status = this.ph < 7
        ? 'Indicator turns red - solution is acidic'
        : this.ph > 7
        ? 'Indicator turns blue - solution is basic'
        : 'Indicator turns green - solution is neutral'
    },
    heat() {
      this.temperature = Math.min(100, this.temperature + 10)
      this.liquidLevel = Math.min(98, this.liquidLevel + 5)
      this.status = 'Heated - temperature is now ' + this.temperature + 'C'
      this.checkReaction()
    },
    checkReaction() {
      if (this.liquidLevel >= 95) {
        this.reaction = 'flood'
        this.status = 'The flask overflowed!'
      } else if (this.hasAcid && this.hasBase && this.temperature >= 60) {
        this.reaction = 'explosion'
        this.status = 'Reaction complete - a foam explosion occurred!'
      } else if (this.temperature >= 80) {
        this.reaction = 'fire'
        this.status = 'Reaction is overheating - flames visible!'
      } else if (this.hasAcid && this.hasBase) {
        this.reaction = 'bubbling'
        this.status = 'Neutralization reaction - bubbles forming'
      }
      if (this.reaction !== 'none') {
        setTimeout(() => { this.reaction = 'none' }, 2200)
      }
    },
    reset() {
      this.ph = 7
      this.temperature = 22
      this.liquidLevel = 60
      this.hasIndicator = false
      this.hasAcid = false
      this.hasBase = false
      this.reaction = 'none'
      this.status = 'Idle - add a chemical to begin'
    },
  },
})
