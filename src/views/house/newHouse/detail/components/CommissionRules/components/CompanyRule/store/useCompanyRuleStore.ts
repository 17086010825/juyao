/*
 * @Author: bowen
 * @Date: 2022-10-31 15:28:08
 * @LastEditors: bowen
 * @LastEditTime: 2022-11-09 14:17:43
 * @Description: 甲方规则store
 */
import { defineStore } from 'pinia'
import { companyRuleList, searchAdvanceRule } from '@/api/house/newHouse/detail/commissionRule'

export const useCompanyRuleStore = defineStore('companyRule', () => {
  // 到期状态
  const expiryStatus = ref(0)

  const houseId = ref(null)

  const list = ref([])

  // 垫佣规则
  const advanceData = ref({
    advance: 0,
    advanceRate: null,
  })

  const getRuleList = async () => {
    const res = await companyRuleList({
      houseId: houseId.value,
      overdue: expiryStatus.value,
    })
    list.value = res.data
  }

  /**
   * @description: 获取垫佣规则
   * @return {*}
   */
  const getAdvanceRule = async () => {
    const res = await searchAdvanceRule({ houseId: houseId.value })
    advanceData.value = res.data
  }

  return { expiryStatus, houseId, list, advanceData, getRuleList, getAdvanceRule }
})
