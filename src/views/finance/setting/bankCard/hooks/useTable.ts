/*
 * @Author: bowen
 * @Date: 2022-09-13 08:36:26
 * @LastEditors: bowen
 * @LastEditTime: 2022-09-28 10:19:29
 * @Description: file content
 */
import { bankDeptList } from '@/api/financial'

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
    // 录入人
    if (searchParams.creatorIdList && searchParams.creatorIdList.length) {
      searchParams.createBy = searchParams.creatorIdList[searchParams.creatorIdList.length - 1]
    }
    // 所属人
    if (searchParams.userIdList && searchParams.userIdList.length) {
      searchParams.userId = searchParams.userIdList[searchParams.userIdList.length - 1]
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
    bankDeptList({ ...listParams, ...params })
      .then((res: any) => {
        isLoading.value = false
        if (res.code === 200) {
          res.data.forEach((item) => {
            item.delLoading = false
            item.editLoading = false
          })
          data.value = res.data
          total.value = res.total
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
