import { payList } from '@/api/port'

/*
 * @Author: bowen
 * @Date: 2022-09-13 08:36:26
 * @LastEditors: sunye 1296890136@qq.com
 * @LastEditTime: 2022-11-08 14:01:51
 * @Description: file content
 */
const useTable = () => {
  const data = ref([])
  const total = ref(0)
  const isLoading = ref(false)
  const listParams = reactive({
    size: 20,
    current: 1,
  })

  const get = (searchParams?: any) => {
    isLoading.value = true
    payList({ ...listParams, ...searchParams })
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
