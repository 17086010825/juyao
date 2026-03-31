import { keyNumberDetail } from '@/api/dataStatistics'

const useDialog = () => {
  const defaultData = () => {
    return {
      userName: '',
      code: '',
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
  const page = reactive({
    current: 1,
    size: 10,
  })
  // 获取详情列表
  const getList = async () => {
    console.log({ ...state.detailInfo, ...state.listQuery })
    const res = await keyNumberDetail({ ...state.detailInfo, ...state.listQuery })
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
    getList,
  }
}
export default useDialog