import { buildingImageList, layoutList } from '@/api/house/newHouse/detail'

/*
 * @Author: bowen
 * @Date: 2022-10-21 15:34:26
 * @LastEditors: bowen
 * @LastEditTime: 2022-11-07 10:51:48
 * @Description: file content
 */
const useList = (houseId) => {
  const layoutImageList = ref()
  const imageList = ref()
  const getLayoutList = () => {
    layoutList({ houseId }).then((res) => {
      if (res.code === 200) {
        layoutImageList.value = res.data
      }
    })
  }
  const getImageList = () => {
    buildingImageList({ houseId }).then((res) => {
      if (res.code === 200) {
        imageList.value = res.data
      }
    })
  }
  return {
    layoutImageList,
    getLayoutList,
    imageList,
    getImageList,
  }
}
export default useList
