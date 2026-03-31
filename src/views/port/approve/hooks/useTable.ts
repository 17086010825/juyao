/*
 * @Author: bowen
 * @Date: 2022-09-13 08:36:26
 * @LastEditors: sunye 1296890136@qq.com
 * @LastEditTime: 2022-11-09 11:06:46
 * @Description: file content
 */
import { listPortWarrant } from '@/api/port'

const useTable = () => {
  const data = ref([]) // 表格数据
  const total = ref(0) // 表格总条数
  const isLoading = ref(false) // 表格加载状态
  // 搜索参数
  const listParams = reactive({
    size: 20,
    current: 1,
  })
  const reject = reactive({
    id: '',
    visible: false,
    loading: false,
    version: 0,
  })
  /**
   * @description: 获取搜索
   * @param {any} searchParams
   * @return {*}
   */
  const get = (searchParams?: any) => {
    isLoading.value = true
    listPortWarrant({ ...listParams, ...searchParams })
      .then((res: any) => {
        isLoading.value = false
        if (res.code === 200) {
          data.value = res.data.collection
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
    reject,
    getTableList: get,
  }
}

export default useTable
