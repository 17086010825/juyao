
/*
 * @Description: 招聘渠道
 * @Version: 1.0
 * @Author: sunye
 * @Date: 2023-04-16 21:40:00
 * @LastEditors: sunye
 * @LastEditTime: 2023-04-20 09:28:07
 */
import * as api from "@/api/dataStatistics"
const useTable = () => {
  const defaultData = () => {
    return {
      dateList: [],
      dateType: 0,
      dayList: [],
      monthList: [],
      year: '',

    }
  }
  const state = reactive({
    tableData: [],
    total: 0,
    listQuery: defaultData(),

  })
  const column = ref([])//列数组
  const page = reactive({
    sortName: '',//排序字段
    sortType: 0//排序类型
  })
  // 获取列表
  const getList = async () => {
    const res = await api.channelsList({ ...state.listQuery, ...page })
    column.value = res.data.title || []
    state.tableData = res.data.row || []
    console.log("🚀 ~ file: useTable.ts:38 ~ getList ~ res:", res)
  }

  // 初始化序号
  const pushIndex = () => {
    state.tableData.forEach((i, index) => {
      i.index = index + 1
    })
  }

  // 排序
  const sortChange = (column) => {
    page.sortName = column.prop
    page.sortType = column.order === 'descending' ? 1 : 0
    getList()

  }
  const rowClassName = (row, rowIndex) => {
    console.log("🚀 ~ file: useWarZone.ts:77 ~ rowClassName ~ row, rowIndex:", row, rowIndex)

  }


  // 查询
  const onSearch = () => {
    if (state.listQuery.dateType === 0) {
      state.listQuery.dateList = state.listQuery.dayList
    }
    if (state.listQuery.dateType === 1) {
      state.listQuery.dateList = state.listQuery.monthList
    }
    if (state.listQuery.dateType === 2) {
      state.listQuery.dateList = [state.listQuery.year]
    }
    getList()
  }

  // 重置
  const onReset = () => {
    state.listQuery = defaultData()
    column.value = []
  }
  return {
    state,
    page,
    onSearch,
    onReset,
    pushIndex,
    sortChange,
    rowClassName,
    column,
    getList
  }


}
export default useTable