/*
 * @Description: 消息通知
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-04-16 15:29:22
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-16 15:36:15
 */
import { store } from '@/store'
import { defineStore } from 'pinia'

export const useNotifyStore = defineStore({
  id: 'pure-notify',
  state: () => ({
    // 消息通知数量
    notifyNum: 0,
  }),
  actions: {
    /** 打开信息通知 */
    changeNotifyNum(num: number) {
      this.notifyNum = num
    },
  },
})

export function useNotifyStoreHook() {
  return useNotifyStore(store)
}
