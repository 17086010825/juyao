/*
 * @Description: loading设置
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-07-24 14:50:29
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-02-27 14:58:45
 */
import { defineStore } from 'pinia'

export const useLoadingStore = defineStore('loading', () => {
  const handleLoading = (promise, stateProxy, loading) => {
    if (stateProxy && loading) {
      stateProxy[loading] = true
      return promise
        .then((res) => {
          stateProxy[loading] = false
          return res
        })
        .catch((error) => {
          stateProxy[loading] = false
          return Promise.reject(error.response?.data?.message)
        })
    } else {
      return promise
        .then((res) => {
          return res
        })
        .catch((error) => {
          return Promise.reject(error.response?.data?.message)
        })
    }
  }

  return {
    handleLoading,
  }
})
