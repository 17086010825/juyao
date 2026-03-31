
/*
 * @Description: 
 * @Version: 1.0
 * @Author: sunye
 * @Date: 2023-04-11 21:57:52
 * @LastEditors: sunye
 * @LastEditTime: 2023-04-25 18:14:45
 */
import { performanceDetail } from '@/api/dataStatistics'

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
    actived: 1,
    total: 0,
    tableData: [],
    listQuery: defaultData(),
    detailInfo: {},//接收参数

  })
  const page = reactive({
    current: 1,
    size: 10,
  })
  // 获取详情列表
  const getList = async () => {
    const res = await performanceDetail({ ...state.detailInfo, ...state.listQuery })
    state.tableData = res.data
  }
  // 查询
  const onReset = () => {
    page.current = 1
    getList()
  }

  //重置
  const onSearch = () => {
    state.listQuery = defaultData()
    getList()
  }
  return {
    state,
    page,
    onReset,
    onSearch,
    getList
  }
}
export default useDialog