import { electronicContractsList } from '@/api/house/newHouse/detail'

/*
 * @Author: bowen
 * @Date: 2022-10-26 13:03:27
 * @LastEditors: bowen
 * @LastEditTime: 2022-11-08 14:17:14
 * @Description: file content
 */
const useList = (id) => {
  const list = ref([])
  const get = () => {
    electronicContractsList({ houseId: id }).then((res) => {
      if (res.code === 200) {
        list.value = res.data
      }
    })
  }
  return {
    list,
    get,
  }
}
export default useList
