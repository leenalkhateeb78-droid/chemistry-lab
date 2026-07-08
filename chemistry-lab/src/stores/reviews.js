import { defineStore } from 'pinia'

const REVIEWS_KEY = 'chemlab_reviews'

const seedReviews = [
  { id: 'seed1', name: 'Layla A.', role: '10th Grade', rating: 5, text: 'First time I truly understood titration. The animations helped a lot!' },
  { id: 'seed2', name: 'Mr. Adnan', role: 'Teacher', rating: 5, text: 'A great tool for my class - students got hooked on it.' },
  { id: 'seed3', name: 'Omar K.', role: '8th Grade', rating: 4, text: 'The XP and badge system keeps me coming back every day.' },
  { id: 'seed4', name: 'Sara M.', role: '11th Grade', rating: 5, text: 'The virtual lab feels so real without any of the safety worries.' },
  { id: 'seed5', name: 'Yousef R.', role: '9th Grade', rating: 4, text: 'I like the chatbot assistant, it helps me find experiments fast.' },
]

function loadExtra() {
  try {
    const raw = localStorage.getItem(REVIEWS_KEY)
    return raw ? JSON.parse(raw) : []
  } catch {
    return []
  }
}

function saveExtra(list) {
  localStorage.setItem(REVIEWS_KEY, JSON.stringify(list))
}

export const useReviewsStore = defineStore('reviews', {
  state: () => ({
    extraReviews: loadExtra(),
  }),
  getters: {
    all: (state) => [...state.extraReviews, ...seedReviews],
    average: (state) => {
      const list = [...state.extraReviews, ...seedReviews]
      if (!list.length) return 0
      return Math.round((list.reduce((sum, r) => sum + r.rating, 0) / list.length) * 10) / 10
    },
  },
  actions: {
    addReview({ name, role, rating, text }) {
      const review = {
        id: 'r_' + Date.now(),
        name: name || 'Anonymous',
        role: role || '',
        rating: Math.min(5, Math.max(1, rating)),
        text,
      }
      this.extraReviews.unshift(review)
      saveExtra(this.extraReviews)
    },
  },
})
