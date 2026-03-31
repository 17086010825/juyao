/*
 * @Author: bowen
 * @Date: 2022-09-13 08:36:26
 * @LastEditors: bowen
 * @LastEditTime: 2022-09-26 14:50:36
 * @Description: file content
 */
import { loanList } from '@/api/borrow'

const useTable = () => {
  const data = ref([]) // 表格数据
  const total = ref(0) // 表格总条数
  const isLoading = ref(false) // 表格加载状态
  // 搜索参数
  const listParams = reactive({
    size: 20,
    current: 1,
  })
  const pageAmount = ref(0)
  const allAmount = ref(0)

  const beforSearch = (searchParams) => {
    if (!searchParams) {
      return {}
    }
    // 审核人
    const checkUserIdList = searchParams?.checkUserIdList
    if (checkUserIdList?.length) {
      searchParams.checkUserId = checkUserIdList[checkUserIdList.length - 1]
    }
    // 制单人
    const createByList = searchParams?.createByList
    if (createByList?.length) {
      searchParams.createBy = createByList[createByList.length - 1]
    }
    // 付款人
    const payPareeIdList = searchParams?.payPareeIdList
    if (payPareeIdList?.length) {
      searchParams.payPareeId = payPareeIdList[payPareeIdList.length - 1]
    }
    // // 借款日期
    // if (searchParams.borrowingDate && searchParams.borrowingDate.length !== 0) {
    //   searchParams.dateStart = searchParams.borrowingDate[0]
    //   searchParams.dateEnd = searchParams.borrowingDate[1]
    // }
    //
    // // 付款日期
    // if (searchParams.payDate && searchParams.payDate.length !== 0) {
    //   searchParams.payDateStart = searchParams.payDate[0]
    //   searchParams.payDateEnd = searchParams.payDate[1]
    // }
    //
    // // 审核日期
    // if (searchParams.checkDate && searchParams.checkDate.length !== 0) {
    //   searchParams.dateStatusStart = searchParams.checkDate[0]
    //   searchParams.dateStatusEnd = searchParams.checkDate[1]
    // }

    return searchParams
  }

  /**
   * @description: 获取搜索
   * @param {any} searchParams
   * @return {*}
   */
  const get = async (searchParams?: any) => {
    isLoading.value = true
    const search = await beforSearch(searchParams)
    loanList({ ...listParams, ...search })
      .then((res: any) => {
        isLoading.value = false
        if (res.code === 200) {
          data.value = res.data
          total.value = res.total
          pageAmount.value = res.pageAmount
          allAmount.value = res.allAmount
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
    pageAmount,
    allAmount,
    getTableList: get,
  }
}

export default useTable
