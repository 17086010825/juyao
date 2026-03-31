/*
 * @Author: bowen
 * @Date: 2022-10-31 15:28:08
 * @LastEditors: bowen
 * @LastEditTime: 2022-11-09 14:54:40
 * @Description: 甲方规则store
 */
import { defineStore } from 'pinia'
import { shopRuleList } from '@/api/house/newHouse/detail/commissionRule'

export const useShopRuleStore = defineStore('shopRule', () => {
  // 到期状态
  const expiryStatus = ref(0)

  const houseId = ref(null)

  const list = ref([])

  const getRuleList = async () => {
    const res = await shopRuleList({
      houseId: houseId.value,
      overdue: expiryStatus.value,
    })
    list.value = res.data
  }

  return { expiryStatus, houseId, list, getRuleList }
})
