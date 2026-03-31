// 根据小区code查询小区是否开启座栋
import { queryValidData } from '@/api/house/second/operate'

const openTung = async (villageCode) => {
  let list = []
  let request = false
  const res = await queryValidData()
  list = res.data || []
  list.forEach((i) => {
    i.children?.forEach((j) => {
      j.children?.forEach((k) => {
        if (k.code === villageCode) {
          request = true
        } else {
          request = false
        }
      })
    })
  })
  console.log('🚀 ~ file: useOpenTung.ts:7 ~ openTung ~ list', request)

  return request
}
export default openTung
