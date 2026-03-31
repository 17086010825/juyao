/*
 * @Author: bowen
 * @Date: 2022-09-13 08:36:26
 * @LastEditors: bowen
 * @LastEditTime: 2022-10-10 11:26:00
 * @Description: file content
 */
import { listHappenBondRelation1, listHappenBondRelation2 } from '@/api/relation'

const useTable = ({ page }) => {
  const data = ref([]) // 表格数据
  const total = ref(0) // 表格总条数
  const isLoading = ref(false) // 表格加载状态
  // 搜索参数
  const listParams = reactive({
    size: 20,
    current: 1,
  })
  const amount = reactive({
    all: 0,
    page: 0,
  })

  const beforeGetParamsFormat = (searchParams) => {
    const params = {
      // 搜索参数
      bondCode: '', // 单据编号
      userName: '', // 用户编号
      checkStatus: null, // 审核状态
      bondType: '', //类型搜索
      startDate: '', // 开始日期
      endDate: '', // 结束日期
      userId: null, // 用户id
      checkUserId: null, // 审核人id
      deptId: null, // 子部门id
      parDeptId: null, // 第一级部门id
    }
    // 编号
    if (searchParams.codeType === 1) {
      params.bondCode = searchParams.code
    } else if (searchParams.codeType === 2) {
      params.userName = searchParams.code
    }
    // 人员
    if (searchParams.userIdList.length) {
      if (searchParams.userType === 1) {
        params.userId = searchParams.userIdList[searchParams.userIdList.length - 1]
      } else if (searchParams.userType === 2) {
        params.checkUserId = searchParams.userIdList[searchParams.userIdList.length - 1]
      }
    }

    // 类型
    params.bondType = searchParams.bondType
    // 日期
    if (searchParams.date && searchParams.date.length) {
      params.startDate = searchParams.date[0]
      params.endDate = searchParams.date[1]
    }

    // 部门
    if (searchParams.deptIdList) {
      if (searchParams.deptIdList.length === 1) {
        params.parDeptId = searchParams.deptIdList[0]
      } else if (searchParams.deptIdList.length === 2) {
        params.parDeptId = searchParams.deptIdList[0]
        params.deptId = searchParams.deptIdList[1]
      }
    }

    // 审核状态
    params.checkStatus = searchParams.checkStatus

    return params
  }
  /**
   * @description: 获取搜索
   * @param {any} searchParams
   * @return {*}
   */
  const get = async (searchParams?: any) => {
    isLoading.value = true
    const func = page === 'extract' ? listHappenBondRelation1 : listHappenBondRelation2
    const params = searchParams ? await beforeGetParamsFormat(searchParams) : {}
    func({ ...listParams, ...params })
      .then((res: any) => {
        isLoading.value = false
        if (res.code === 200) {
          const list = res.data.pageData

          data.value = list.collection
          total.value = list.total
          // 金钱
          amount.all = res.data.allAmount
          amount.page = res.data.pageAmount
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
