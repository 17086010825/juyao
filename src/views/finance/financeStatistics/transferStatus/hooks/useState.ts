/*
 * @Author: bowen
 * @Date: 2022-09-13 08:35:05
 * @LastEditors: bowen
 * @LastEditTime: 2022-09-27 14:51:52
 * @Description: file content
 */

import { secondSearch } from '@/api/contract'

const useState = () => {
  const payMode = ref([])
  const transferNode = ref([])
  const searchParams = reactive({
    // 搜索参数
    signDateList: [],
    signDate: { min: null, max: null },
    status: null,
    transferNode: null,
    operateDateList: [],
    operateDate: { min: null, max: null },
    planDateList: [],
    planDate: { min: null, max: null },
    a: '',
    payMode: null,
  })
  const getPayMode = () => {
    secondSearch().then((res) => {
      if (res.code === 200) {
        payMode.value = res.data.payMode
        transferNode.value = res.data.transferNode
      }
    })
  }
  onMounted(() => {
    getPayMode()
  })
  return {
    payMode,
    transferNode,
    searchParams,
  }
}

export default useState
