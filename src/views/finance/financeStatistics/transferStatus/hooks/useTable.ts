/*
 * @Author: bowen
 * @Date: 2022-09-13 08:36:26
 * @LastEditors: bowen
 * @LastEditTime: 2022-09-27 14:32:34
 * @Description: file content
 */

import { dealTransferStats } from '@/api/financial'

const useTable = () => {
  const data = ref([]) // 表格数据
  const total = ref(0) // 表格总条数
  const isLoading = ref(false) // 表格加载状态
  // 搜索参数
  const listParams = reactive({
    size: 20,
    current: 1,
  })

  const beforeGet = (searchParams) => {
    if (!searchParams) {
      return {}
    }
    if (searchParams.signDateList && searchParams.signDateList.length) {
      searchParams.signDate.min = searchParams.signDateList[0]
      searchParams.signDate.max = searchParams.signDateList[1]
    }

    const userIdList = searchParams.userIdList
    if (userIdList && userIdList.length) {
      searchParams.userOption.enumKey = 1
      searchParams.userOption.value = userIdList[userIdList.length - 1]
    } else {
      const deptIdList = searchParams.deptIdList
      if (deptIdList && deptIdList.length == 1) {
        searchParams.userOption.enumKey = 3
        searchParams.userOption.value = deptIdList[0]
      } else if (deptIdList && deptIdList.length == 2) {
        searchParams.userOption.enumKey = 2
        searchParams.userOption.value = deptIdList[1]
      }
    }
    if (searchParams.operateDateList && searchParams.operateDateList.length) {
      searchParams.operateDate.min = searchParams.operateDateList[0]
      searchParams.operateDate.max = searchParams.operateDateList[1]
    }

    if (searchParams.planDateList && searchParams.planDateList.length) {
      searchParams.planDate.min = searchParams.planDateList[0]
      searchParams.planDate.max = searchParams.planDateList[1]
    }

    return searchParams
  }

  /**
   * @description: 获取搜索
   * @param {any} searchParams
   * @return {*}
   */
  const get = async (searchParams?: any) => {
    isLoading.value = true
    const params = await beforeGet(searchParams)
    dealTransferStats({ ...listParams, ...params })
      .then((res: any) => {
        isLoading.value = false
        if (res.code === 200) {
          data.value = res.data.transferStats
          total.value = res.data.total
        }
      })
      .catch(() => {
        isLoading.value = false
      })
  }
  return {
    tableData: data,
    tableTotal: total,
    listParams,
    isLoading,
    getTableList: get,
  }
}

export default useTable
