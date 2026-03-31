/*
 * @Author: bowen
 * @Date: 2022-09-13 08:36:26
 * @LastEditors: bowen
 * @LastEditTime: 2022-09-26 08:21:15
 * @Description: file content
 */
import { bondList } from '@/api/bond'

const useTable = () => {
  const data = ref([]) // 表格数据
  const total = ref(0) // 表格总条数
  const isLoading = ref(false) // 表格加载状态
  // 搜索参数
  const listParams = reactive({
    size: 20,
    current: 1,
  })

  const beforeSearch = async (searchParams) => {
    const userIdList = searchParams?.userIdList
    if (userIdList) {
      searchParams.userId = userIdList[userIdList.length - 1]
    }

    const deptIdList = searchParams?.deptIdList
    if (deptIdList) {
      if (deptIdList.length) {
        if (deptIdList.length === 1) {
          searchParams.parDeptId = deptIdList[deptIdList.length - 1]
        }
        if (deptIdList.length === 2) {
          searchParams.deptId = deptIdList[deptIdList.length - 1]
        }
      }
    }

    return searchParams || {}
  }

  /**
   * @description: 获取搜索
   * @param {any} searchParams
   * @return {*}
   */
  const get = async (searchParams?: any) => {
    isLoading.value = true
    const params = await beforeSearch(searchParams)
    bondList({ ...listParams, ...params })
      .then((res: any) => {
        isLoading.value = false
        if (res.code === 200) {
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
