import { defineStore } from 'pinia'

export const useLabStore = defineStore('lab', {
  state: () => ({
    ph: 7,
    temperature: 22,
    hasIndicator: false,
    status: 'Idle - add a chemical to begin',
  }),
  actions: {
    addHCl() {
      this.ph = Math.max(1, this.ph - 2)
      this.status = 'Added hydrochloric acid - pH decreased'
    },
    addNaOH() {
      this.ph = Math.min(14, this.ph + 2)
      this.status = 'Added sodium hydroxide - pH increased'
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
      this.status = 'Heated - temperature is now ' + this.temperature + 'C'
    },
    reset() {
      this.ph = 7
      this.temperature = 22
      this.hasIndicator = false
      this.status = 'Idle - add a chemical to begin'
    },
  },
})
