import { defineStore } from 'pinia'
export const useModalStore = defineStore('homeModalVisible', () => {
  const visiblePool = reactive(new Map())
  const visiblePoolData = reactive({})
  const openModal = (name, data?: Object) => {
    visiblePool.set(name, true)
    visiblePoolData[name] = data
  }

  const closeModal = (name) => {
    visiblePool.delete(name)
    visiblePoolData[name] = {}
  }

  const getModal = (name) => {
    return visiblePool.get(name)
  }
  const getData = (name) => {
    return visiblePoolData[name]
  }
  return {
    visiblePool,
    visiblePoolData,
    openModal,
    closeModal,
    getModal,
    getData,
  }
})
