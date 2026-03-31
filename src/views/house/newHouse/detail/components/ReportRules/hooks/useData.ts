import { reportRulesList } from '@/api/house/newHouse/detail'

/*
 * @Author: bowen
 * @Date: 2022-10-26 08:26:01
 * @LastEditors: bowen
 * @LastEditTime: 2023-02-18 13:48:08
 * @Description: file content
 */
const useData = () => {
  const data = ref<any>({})
  const get = (id?: string) => {
    reportRulesList({ houseId: id }).then((res) => {
      if (res.code === 200) {
        data.value = res.data
      }
    })
  }
  return {
    data,
    get,
  }
}

export default useData
