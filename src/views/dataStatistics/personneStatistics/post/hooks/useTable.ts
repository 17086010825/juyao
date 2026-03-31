
/*
 * @Description: 
 * @Version: 1.0
 * @Author: sunye
 * @Date: 2023-04-16 21:40:00
 * @LastEditors: sunye
 * @LastEditTime: 2023-04-20 08:17:36
 */
import * as api from "@/api/dataStatistics"
const useTable = () => {
  const defaultData = () => {
    return {
      userTenureStatus: "",
      jobIdList: [],

    }
  }
  const state = reactive({
    tableData: [],
    total: 0,
    listQuery: defaultData(),
  })
  const searchParams = reactive({
    sortName: '',//排序字段
    sortType: '',//排序类型
  })
  const jobList = ref([])

  // 获取岗位数组
  const getJobList = async () => {
    const res = await api.jobsList()
    jobList.value = res.data || []
  }

  // 初始化列表
  const getList = async () => {
    const res = await api.educationsList({ ...state.listQuery, ...searchParams })
    state.tableData = res.data || []
    console.log("🚀 ~ file: useTable.ts:36 ~ getList ~ res:", res)
  }

  // 排序更新序号
  const sortChange = (column, prop, order) => {
    console.log("🚀 ~ file: useWarZone.ts:66 ~ sortChange ~ e:", column, prop, order)
    searchParams.sortName = column.prop
    searchParams.sortType = column.order === 'descending' ? 1 : 0
    getList()
  }


  // 查询
  const onSearch = () => {
    getList()
  }

  // 重置
  const onReset = () => {
    state.listQuery = defaultData()
    getList()
  }



  // 监听年份选择

  return {
    state,
    onSearch,
    onReset,
    sortChange,
    getJobList,
    jobList,
    getList
  }


}
export default useTable