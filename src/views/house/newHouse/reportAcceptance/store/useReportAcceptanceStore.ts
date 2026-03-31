/*
 * @Author: bowen
 * @Date: 2022-11-14 08:56:52
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2023-01-02 14:59:13
 * @Description: file content
 */
import { dayjs } from 'element-plus'
import { defineStore } from 'pinia'
import type { TabsPaneContext } from 'element-plus'

export const useReportAcceptanceStore = defineStore('reportAcceptance', () => {
  const activeTab = ref('TabAll')
  const list = ref([])

  const listTotal = ref(0)

  const listLoadingStatus = ref(false)

  const defaultListParams = () => ({
    size: 10,
    current: 1,
    villageName: '',
    checkStatus: '',
    area: '',
    regionCode: [],
    areaCode: [],
    shelfStatus: '',
    startDate: dayjs().subtract(3, 'month').format('YYYY-MM-DD'),
    endDate: dayjs().format('YYYY-MM-DD'),
    configItemChildType: 11002,
  })

  const listParams = reactive(defaultListParams())

  function handleTabClick(tab: TabsPaneContext) {
    activeTab.value = `${tab.paneName}`
  }

  const getList = async () => {
    // listLoadingStatus.value = true
    // const res: any = await propertyReviewList(listParams)
    // list.value = res.data
    // listTotal.value = res.total
    listLoadingStatus.value = false
  }

  const listParamsReset = () => {
    Object.assign(listParams, defaultListParams())
  }

  return {
    list,
    listTotal,
    listLoadingStatus,
    listParams,
    getList,
    activeTab,
    listParamsReset,
    handleTabClick,
  }
})
