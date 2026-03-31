/*
 * @Author: bowen
 * @Date: 2022-11-01 15:37:35
 * @LastEditors: bowen
 * @LastEditTime: 2023-01-11 11:25:50
 * @Description: file content
 */
import { defineStore } from 'pinia'
import { commissionRuleList } from '@/api/house/newHouse/commissionRule'
import { getPartnersOption } from '@/api/house/newHouse/platformConfiguration'

export const usePartyARuleAuditStore = defineStore('partyARuleAudit', () => {
  const list = ref([])

  const listTotal = ref(0)

  const listLoadingStatus = ref(false)

  const defaultListParams = () => ({
    size: 10,
    current: 1,
    area: '',
    areaCodes: [],
    villageName: '',
    platformId: null,
    checkStatus: '',
    regionCodes: [],
    sort: null,
  })

  const listParams = reactive(defaultListParams())

  const getList = async () => {
    listLoadingStatus.value = true
    const res: any = await commissionRuleList(listParams)
    list.value = res.data
    listTotal.value = res.total
    listLoadingStatus.value = false
  }

  const listParamsReset = () => {
    Object.assign(listParams, defaultListParams())
  }

  const partnersOption = ref([])

  const getPartners = async () => {
    const res = await getPartnersOption()
    partnersOption.value = res.data
  }

  return {
    list,
    listTotal,
    listLoadingStatus,
    listParams,
    getList,
    listParamsReset,
    getPartners,
    partnersOption,
  }
})
