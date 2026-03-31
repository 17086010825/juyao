/*
 * @Author: bowen
 * @Date: 2022-09-13 08:36:26
 * @LastEditors: bowen
 * @LastEditTime: 2022-09-28 15:52:19
 * @Description: file content
 */

import { unSealList } from '@/api/dataDocking'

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
    // 返还日期
    if (searchParams.returnDate && searchParams.returnDate.length) {
      searchParams.startDate = searchParams.returnDate[0]
      searchParams.endDate = searchParams.returnDate[1]
    }

    // 审核日期
    if (searchParams.checkDate && searchParams.checkDate.length) {
      searchParams.startCheckDate = searchParams.checkDate[0]
      searchParams.endCheckDate = searchParams.checkDate[1]
    }

    // 封盘人
    const sealUserIdList = searchParams.sealUserIdList
    if (sealUserIdList && sealUserIdList.length) {
      searchParams.sealUserId = sealUserIdList[sealUserIdList.length - 1]
    }
    // 封盘部门
    const sealDeptIdList = searchParams.sealDeptIdList
    // 父部门
    if (sealDeptIdList && sealDeptIdList.length === 1) {
      searchParams.sealParDeptId = sealDeptIdList[sealDeptIdList.length - 1]
    }
    // 子部门
    if (sealDeptIdList && sealDeptIdList.length === 2) {
      searchParams.sealDeptId = sealDeptIdList[sealDeptIdList.length - 1]
    }
    // 返还人
    const returnUserIdList = searchParams.returnUserIdList
    if (returnUserIdList && returnUserIdList.length) {
      searchParams.returnUserId = returnUserIdList[returnUserIdList.length - 1]
    }
    // 返还部门
    const returnDeptIdList = searchParams.returnDeptIdList
    // 父部门
    if (returnDeptIdList && returnDeptIdList.length === 1) {
      searchParams.returnParDeptId = returnDeptIdList[returnDeptIdList.length - 1]
    }
    // 子部门
    if (returnDeptIdList && returnDeptIdList.length === 2) {
      searchParams.returnDeptId = returnDeptIdList[returnDeptIdList.length - 1]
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
    unSealList({ ...listParams, ...params })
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
