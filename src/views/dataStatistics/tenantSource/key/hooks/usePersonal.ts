/*
 * @Description: 
 * @Version: 1.0
 * @Author: sunye
 * @Date: 2023-04-11 21:57:52
 * @LastEditors: sunye
 * @LastEditTime: 2023-04-25 18:01:03
 */
import { ElMessage } from 'element-plus';
import * as api from "@/api/dataStatistics"

const useWarZone = () => {
  const defaultData = () => {
    return {
      dateList: [],//日期选择（数组）
      idList: [],
      dateType: [],
      deptArea: [],
      sortField: '',
      userName: ''
    }
  }
  const state = reactive({
    tableData: [],
    total: 0,
    listQuery: defaultData(),
    totalKeyCount: 0
  })
  const page = reactive({
    current: 1,
    size: 20
  })
  const deptList = [
    { id: 1, name: '东南战区' },
    { id: 2, name: '西北战区' },
    { id: 3, name: '东北战区' },
  ]

  // 获取列表数据
  const getList = async () => {
    const res = await api.keyNumber({ ...state.listQuery, ...page })
    state.totalKeyCount = res.data[0].totalKeyCount || 0
    state.tableData = res.data || []
    state.total = res.total
    pushIndex()
  }
  // 初始化序号
  const pushIndex = () => {
    state.tableData.forEach((i, index) => {
      i.index = index + 1
    })
  }
  // 排序更新序号
  const sortChange = (column, prop, order) => {
    const symbol = column.order === 'descending' ? '-' : '+'
    const str = column.prop === 'guestAddCount' ? 'guest_add_count' : column.prop === 'secondAddCount' ? 'second_add_count' : column.prop === 'leaseAddCount' ? 'lease_add_count' : ''
    state.listQuery.sortField = symbol + str
    getList()
  }
  // 获取日期搜索
  const getDateList = (dateList, type) => {
    state.listQuery.dateType = type
    state.listQuery.dateList = dateList
  }
  // 获取行政区搜索
  const getArea = (area) => {
    state.listQuery.deptArea = area
  }


  // 查询
  const onSearch = () => {
    page.current = 1
    getList()
  }

  // 重置
  const onReset = () => {
    state.listQuery = defaultData()
    state.tableData = []
  }

  // 分页
  const sizeChange = (size) => {
    page.size = size
    page.current = 1
    getList()

  }
  const handleCurrentChange = (current) => {
    page.current = current
    getList()

  }

  return {
    state,
    page,
    deptList,
    sizeChange,
    handleCurrentChange,
    onSearch,
    onReset,
    pushIndex,
    sortChange,
    getDateList,
    getArea
  }


}
export default useWarZone