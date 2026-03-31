/*
 * @Author: bowen
 * @Date: 2022-09-13 08:35:05
 * @LastEditors: bowen
 * @LastEditTime: 2022-10-10 11:29:28
 * @Description: file content
 */

import { getEnumeration, selectCommunity } from '@/api/dataDocking'

const useState = () => {
  const searchParams = reactive({
    // 搜索参数
    sealCode: '',
    returnCode: '',
    startDate: '',
    endDate: '',
    startCheckDate: '',
    endCheckDate: '',
    houseCode: '',
    houseName: '',
    sealUserName: '',
    returnType: '',
    returnUserName: '',
    returnMode: '',
    checkStatus: '',
    cancelType: '',
    sealUserIdList: [],
    sealDeptIdList: [],
    returnUserIdList: [],
    returnDeptIdList: [],
    returnDate: [],
    checkDate: [],
  })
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

  const returnTypeList = ref([
    {
      code: 1,
      name: '举报返还',
    },
    {
      code: 2,
      name: '到期返还',
    },
    {
      code: 3,
      name: '售出',
    },
    {
      code: 4,
      name: '取消',
    },
    {
      code: 5,
      name: '回访',
    },
  ])
  const returnModeList = ref([
    {
      code: 1,
      name: '转工资',
    },
    {
      code: 2,
      name: '公司扣回',
    },
  ])

  const cancelTypeList = ref([
    {
      name: '举报',
      code: '1',
    },
    {
      name: '到期',
      code: '2',
    },
    {
      name: '出售',
      code: '3',
    },
  ])

  const remoteMethodLoading = ref(false)
  const presellList = ref([])
  const collectionList = ref([])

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
  const getgetEnumerationList = () => {
    getEnumeration('collectionReturnType,collectionCancelType,collectionMode,collectionReturnMode').then((res) => {
      if (res.code === 200) {
        collectionList.value = res.data.collectionMode
      }
    })
  }
  getgetEnumerationList()
  return {
    searchParams,
    auditStatus,
    returnTypeList,
    returnModeList,
    collectionList,
    cancelTypeList,
    remoteMethodLoading,
    presellList,
    remoteMethod,
  }
}

export default useState
