import { competitivePlateList, queryCompetitivePlate } from '@/api/house/newHouse/detail/competitivePlate'

/*
 * @Author: bowen
 * @Date: 2022-10-26 11:20:07
 * @LastEditors: bowen
 * @LastEditTime: 2022-11-10 14:21:20
 * @Description: file content
 */
const useTable = (id) => {
  const tableData = ref([])

  const showType = ref(0)
  const get = () => {
    competitivePlateList({ houseId: id, showType: showType.value }).then((res) => {
      if (res.code === 200) {
        tableData.value = res.data || []
      }
    })
  }

  return { tableData, showType, get }
}
export default useTable
