
const useDialog = () => {
  const defaultData = () => {
    return {
      name: '',
      code: '',
      dept: ''
    }
  }
  const state = reactive({
    visible: true,
    actived: 1,
    total: 0,
    tableData: [],
    listQuery: defaultData(),
    
  })
  const tabList = [
    { id: 1, name: '增客量' },
    { id: 2, name: '增新增二手房量' },
    { id: 3, name: '新增租赁房量' },
  ]
  const page = reactive({
    current: 1,
    size: 10,
  })
  // 查询
  const onReset = () => {
    page.current = 1
  }

  //重置
  const onSearch = () => {
    state.listQuery = defaultData()
  }

  // 分页
  const sizeChange = (size) => {
    page.size = size
    page.current = 1
  }
  const handleCurrentChange = (current) => {
    page.current = current
  }
  watch(() => state.actived, (nVal) => {
    // TODO:根据状态加载table
    console.log("🚀 ~ file: useDialog.ts:44 ~ watch ~ nVal:", nVal)
  })
  return {
    state,
    tabList,
    page,
    onReset,
    onSearch,
    sizeChange,
    handleCurrentChange
  }
}
export default useDialog