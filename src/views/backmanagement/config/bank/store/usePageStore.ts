import { defineStore } from 'pinia'

export const useBankStore = defineStore('bank', () => {
  const bankId = ref('')
  return {
    bankId,
  }
})
