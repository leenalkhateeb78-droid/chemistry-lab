import { defineStore } from 'pinia'

export const useUserStore = defineStore('user', {
  state: () => ({
    level: 3,
    xp: 1240,
    xpNeeded: 1500,
    coins: 320,
    completed: 6,
    remaining: 6,
    streak: 5,
    leaderboard: [
      { rank: 1, name: 'Layla A.', xp: 4820 },
      { rank: 2, name: 'Omar K.', xp: 4610 },
      { rank: 3, name: 'Sara M.', xp: 4390 },
      { rank: 4, name: 'Yousef R.', xp: 3980 },
      { rank: 5, name: 'Nour B.', xp: 3720 },
      { rank: 6, name: 'Ali H.', xp: 3510 },
      { rank: 7, name: 'You', xp: 1240, isYou: true },
    ],
    achievements: [
      { key: 'a1', unlocked: true },
      { key: 'a2', unlocked: true },
      { key: 'a3', unlocked: true },
      { key: 'a4', unlocked: false },
      { key: 'a5', unlocked: false },
      { key: 'a6', unlocked: false },
    ],
  }),
  getters: {
    xpPercent: (state) => Math.round((state.xp / state.xpNeeded) * 100),
  },
})
