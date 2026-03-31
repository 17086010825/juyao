/*
 * @Description: 
 * @Version: 1.0
 * @Author: sunye
 * @Date: 2023-04-14 08:19:15
 * @LastEditors: sunye
 * @LastEditTime: 2023-04-25 18:15:11
 */

import { rateDetail } from '@/api/dataStatistics'

const useDialog = () => {
  const defaultData = () => {
    return {
      userName: '',
      dealCode: '',
      deptName: '',
      dealVoucherBusinessCode: ''
    }
  }
  const state = reactive({
    visible: true,
    projectType: 1,
    total: 0,
    tableData: [],
    listQuery: defaultData(),
    detailInfo: {},//接收参数

  })
  // 获取详情列表
  const getList = async () => {
    const res = await rateDetail({ ...state.detailInfo, ...state.listQuery })
    state.tableData = res.data
  }
  // 查询
  const onReset = () => {
    getList()
  }

  //重置
  const onSearch = () => {
    state.listQuery = defaultData()
    getList()
  }

  watch(() => state.projectType, (nVal) => {
    getList()
  })
  return {
    state,
    onReset,
    onSearch,
    getList,
  }
}
export default useDialog