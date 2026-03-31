// import { lookSandbox } from '@/api/newHousePlatform/building/sandbox'

import {
  searchHouseTypeTag,
  searchSandboxDetail,
  searchSandboxList,
  searchSandboxPosition,
} from '@/api/house/newHouse/detail'

/*
 * @Author: bowen
 * @Date: 2022-10-25 13:49:42
 * @LastEditors: sunye
 * @LastEditTime: 2023-01-16 16:50:06
 * @Description: file content
 */
const useData = (id) => {
  const searchParams = reactive({
    roomCodes: [],
    saleCodes: [1, 2, 3],
  })
  const typeTagEnum = ref([])
  const data = ref({
    sandMapUrl: '',
    sandMapTungVOList: [],
  })
  const buildingList = ref([])
  const buildingInfo = ref<any>({})
  searchHouseTypeTag({ houseId: id }).then((res) => {
    typeTagEnum.value = res.data
    searchParams.roomCodes = res.data.map((item) => item.optionCode)
  })
  const getSandboxDetail = async (tungCode) => {
    const detailInfoRes = await searchSandboxDetail({ tungCode, houseId: id, ...searchParams })
    buildingInfo.value = detailInfoRes.data
  }

  const get = () => {
    searchSandboxPosition({ houseId: id, ...searchParams }).then((res) => {
      data.value = res.data
    })
    searchSandboxList({ houseId: id, ...searchParams }).then(async (res) => {
      buildingList.value = res.data
      getSandboxDetail(res.data[0].tungCode)
    })
  }

  return { searchParams, typeTagEnum, data, buildingList, buildingInfo, get, getSandboxDetail }
}
export default useData
