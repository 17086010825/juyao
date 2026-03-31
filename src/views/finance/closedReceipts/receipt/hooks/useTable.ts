/*
 * @Author: bowen
 * @Date: 2022-09-13 08:36:26
 * @LastEditors: bowen
 * @LastEditTime: 2022-09-28 14:03:59
 * @Description: file content
 */

import { sealList } from '@/api/dataDocking'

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
    // 审核日期
    if (searchParams.checkDate && searchParams.checkDate.length) {
      searchParams.startStatusDate = searchParams.checkDate[0]
      searchParams.endStatusDate = searchParams.checkDate[1]
    }
    // 封盘日期
    if (searchParams.closeDate && searchParams.closeDate.length) {
      searchParams.startDate = searchParams.closeDate[0]
      searchParams.endDate = searchParams.closeDate[1]
    }

    // 封盘人
    if (searchParams.sealUserIdList && searchParams.sealUserIdList.length) {
      const sealUserIdList = searchParams.sealUserIdList
      searchParams.sealUserId = sealUserIdList[sealUserIdList.length - 1]
    }

    // 封盘部门
    if (searchParams.sealDeptIdList && searchParams.sealDeptIdList.length) {
      const sealDeptIdList = searchParams.sealDeptIdList
      // 父部门
      if (sealDeptIdList.length === 1) {
        searchParams.sealParDeptId = sealDeptIdList[sealDeptIdList.length - 1]
      }
      // 子部门
      if (sealDeptIdList.length === 2) {
        searchParams.sealDeptId = sealDeptIdList[sealDeptIdList.length - 1]
      }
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
    sealList({ ...listParams, ...params })
      .then((res: any) => {
        isLoading.value = false
        if (res.code === 200) {
          data.value = res.data.records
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
