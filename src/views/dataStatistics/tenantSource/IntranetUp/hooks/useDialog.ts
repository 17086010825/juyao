import { keyNumberDetail } from '@/api/dataStatistics'

const useDialog = () => {
  const defaultData = () => {
    return {
      userName: '',
      code: '',
      codeType: 1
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
  const tabList = [
    { id: 1, name: '增客量' },
    { id: 2, name: '新增二手房量' },
    { id: 3, name: '新增租赁房量' },
  ]
  // 获取详情列表
  const getList = async () => {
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

  watch(() => state.listQuery.codeType, (nVal) => {
    getList()
  })
  return {
    state,
    page,
    onReset,
    onSearch,
    getList,
    tabList
  }
}
export default useDialog