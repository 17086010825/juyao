/*
 * @Author: bowen
 * @Date: 2022-09-13 08:36:26
 * @LastEditors: sunye 1296890136@qq.com
 * @LastEditTime: 2022-09-15 17:22:12
 * @Description: file content
 */
import { getClerkList } from '@/api/port'

const useTable = () => {
  const data = ref([]) // 表格数据
  const isLoading = ref(false) // 表格加载状态
  // 搜索参数
  const listParams = reactive({
    size: 20,
    current: 1,
  })
  const dialogInfo = reactive({
    dialogType: '',
    dialogData: {},
    cherkDialog: false,
  })
  /**
   * @description: 获取搜索
   * @param {any} searchParams
   * @return {*}
   */
  const get = (searchParams?: any) => {
    isLoading.value = true
    getClerkList({})
      .then((res: any) => {
        isLoading.value = false
        if (res.code === 200) {
          data.value = res.data
        }
      })
      .catch(() => {
        isLoading.value = false
      })
  }

  return {
    tableData: data,
    listParams,
    isLoading,
    dialogInfo,
    getTableList: get,
  }
}

export default useTable
