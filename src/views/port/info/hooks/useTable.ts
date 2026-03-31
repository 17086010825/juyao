
/*
 * @Author: bowen
 * @Date: 2022-09-13 08:36:26
 * @LastEditors: sunye
 * @LastEditTime: 2023-01-18 14:19:29
 * @Description: file content
 */
import { portList } from '@/api/port'

const useTable = () => {
  const data = ref([])
  const total = ref(0)
  const selectType = ref(false)
  const isLoading = ref(false)
  const listParams = reactive({
    size: 20,
    current: 1,
  })

  const get = (searchParams?: any) => {
    portList({ ...listParams, ...searchParams })
      .then((res: any) => {
        if (selectType.value) {
          data.value = []
          res.data.forEach((i) => {
            if (i.flagEnable === 1) {
              data.value.push(i)
            }
          })
          console.log('🚀 ~ file: useTable.ts:27 ~ .then ~ data.value', data.value)
        } else {
          data.value = res.data
        }

        total.value = res.total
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
    selectType,
    getTableList: get,
  }
}

export default useTable
