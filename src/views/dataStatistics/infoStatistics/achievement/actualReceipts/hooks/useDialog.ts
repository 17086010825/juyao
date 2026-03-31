/*
 * @Description: 实收款-查看详情
 * @Version: 1.0
 * @Author: sunye
 * @Date: 2023-04-14 08:19:15
 * @LastEditors: sunye
 * @LastEditTime: 2023-04-24 19:21:59
 */
import { yearPerformanceDetail } from "@/api/dataStatistics"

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
    detailInfo: {}

  })
  const page = reactive({
    current: 1,
    size: 10,
  })
  // 获取详情列表
  const getList = async () => {
    const data = {
      dateList: state.detailInfo.dateList,
      dateType: state.detailInfo.dateType,
    }
    const res = await yearPerformanceDetail({ ...data, ...state.detailInfo, ...state.listQuery })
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