/*
 * @Author: bowen
 * @Date: 2022-09-13 08:36:26
 * @LastEditors: sunye
 * @LastEditTime: 2023-01-14 09:01:41
 * @Description: file content
 */
import { applyList, portCheckList } from '@/api/port'

const useTable = ({ isCheckPage }) => {
  const data = ref([]) // 表格数据
  const total = ref(0) // 表格总条数
  const totalPageMoney = ref(0) // 当前页面金额合计
  const isLoading = ref(false) // 表格加载状态
  // 搜索参数
  const listParams = reactive({
    size: 20,
    current: 1,
  })
  /**
   * @description: 搜索前处理参数
   * @param {any} searchParams
   * @return {*}
   */
  const beforeGet = (searchParams?: any) => {
    // 用户姓名
    const userIdList2 = searchParams?.userIdList2 || {}
    if (userIdList2.length) {
      searchParams.userId = userIdList2[userIdList2.length - 1]
    }
    // 申请人部门
    const applyDeptList = searchParams?.applyDeptList || {}
    if (applyDeptList.length) {
      if (applyDeptList.length === 1) {
        searchParams.userParDeptId = applyDeptList[applyDeptList.length - 1]
      }
      if (applyDeptList.length === 2) {
        searchParams.userDeptId = applyDeptList[applyDeptList.length - 1]
      }
    }
    // 扣款人部门
    const subDeptList = searchParams?.subDeptList || {}
    if (subDeptList.length) {
      if (subDeptList.length === 1) {
        searchParams.deductionParDeptId = subDeptList[subDeptList.length - 1]
      }
      if (subDeptList.length === 2) {
        searchParams.deductionDeptId = subDeptList[subDeptList.length - 1]
      }
    }
    // 扣款人
    const userIdList = searchParams?.userIdList || {}
    if (userIdList.length) {
      searchParams.deductionUserId = userIdList[userIdList.length - 1]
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
    const params = searchParams ? await beforeGet(searchParams) : {}
    const func = isCheckPage ? portCheckList : applyList
    func({ ...listParams, ...params })
      .then((res: any) => {
        isLoading.value = false
        if (res.code === 200) {
          data.value = isCheckPage ? res.data : res.data
          total.value = isCheckPage ? res.total : res.total
          totalPageMoney.value = isCheckPage ? res.data.pageAmount : 0
        }
      })
      .catch(() => {
        isLoading.value = false
      })
  }
  return {
    tableData: data,
    tableTotal: total,
    totalPageMoney,
    listParams,
    isLoading,
    getTableList: get,
  }
}

export default useTable
