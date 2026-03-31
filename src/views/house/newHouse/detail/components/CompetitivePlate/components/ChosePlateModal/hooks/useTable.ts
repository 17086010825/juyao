import { competitivePlateChoseList } from '@/api/house/newHouse/detail/competitivePlate'

/*
 * @Author: bowen
 * @Date: 2022-10-26 16:03:10
 * @LastEditors: bowen
 * @LastEditTime: 2022-11-08 15:05:48
 * @Description: file content
 */
const useTable = (id) => {
  const listParams = reactive({
    size: 5,
    current: 1,
  })
  const searchParams = reactive({
    villageName: '',
  })
  const tableList = ref()
  const total = ref()
  const getTableList = () => {
    competitivePlateChoseList({ ...listParams, ...searchParams, houseId: id }).then((res: any) => {
      if (res.code === 200) {
        tableList.value = res.data
        total.value = res.total
      }
    })
  }
  return { listParams, searchParams, tableList, total, getTableList }
}

export default useTable
