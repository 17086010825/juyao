/*
 * @Author: bowen
 * @Date: 2022-09-13 08:35:05
 * @LastEditors: bowen
 * @LastEditTime: 2022-09-28 14:34:12
 * @Description: file content
 */

import { getEnumeration, selectCommunity } from '@/api/dataDocking'

const useState = () => {
  const searchParams = reactive({
    // 搜索参数
    checkStatus: '',
    collection: '',
    endDate: '',
    sealCode: '',
    returnCode: '',
    startDate: '',
    houseCode: '',
    houseName: '',
    sealUserName: '',
    returnType: '',
    returnUserName: '',
    returnMode: '',
    cancelType: '',
    sealUserIdList: [],
    sealDeptIdList: [],
    sealWater: null,
    collectionMode: null,
    checkDate: [], // 审核日期
    closeDate: [], // 封盘日期
  })
  const collectionList = ref([])
  const auditStatus = ref([
    {
      value: 2,
      lable: '待审核',
    },
    {
      value: 3,
      lable: '已审核',
    },
    {
      value: 4,
      lable: '已作废',
    },
  ])
  const presellList = ref([])
  const remoteMethodLoading = ref(false)

  const getgetEnumerationList = () => {
    getEnumeration('collectionReturnType,collectionCancelType,collectionMode,collectionReturnMode').then((res) => {
      if (res.code === 200) {
        collectionList.value = res.data.collectionMode
      }
    })
  }
  getgetEnumerationList()

  // 选择小区
  const remoteMethod = (query) => {
    if (query !== '') {
      remoteMethodLoading.value = true
      selectCommunity(query)
        .then((res) => {
          remoteMethodLoading.value = false
          if (res.code === 200) {
            presellList.value = res.data
          }
        })
        .catch(() => {
          remoteMethodLoading.value = false
        })
    } else {
      return false
    }
  }
  return {
    searchParams,
    collectionList,
    auditStatus,
    presellList,
    remoteMethodLoading,
    remoteMethod,
  }
}

export default useState
