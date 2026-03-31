/*
 * @Author: bowen
 * @Date: 2022-12-06 08:43:14
 * @LastEditors: bowen
 * @LastEditTime: 2022-12-06 09:06:18
 * @Description: 全局信息
 */
import { defineStore } from 'pinia'

/**
 * @description: 全局信息
 * @param {*}
 * @return {*}
 */
export const useGlobalStore = defineStore('global', () => {
  const afterLoginInfo = reactive<{ perms: any[] | null }>({
    perms: null,
  })
  const setAfterLoginInfo = (data) => {
    Object.assign(afterLoginInfo, data)
  }
  return { afterLoginInfo, setAfterLoginInfo }
})
