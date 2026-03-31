import { ElMessage } from 'element-plus';

const useWarZone = () => {
  const defaultData = () => {
    return {
      dateList: [],
      dateType: 0,
      warZone: '',
      deal: ''
    }
  }
  const state = reactive({
    tableData: [
      {
        id: 1,
        date: '2016-05-02',
        name: 'wangxiaohu1',
        num: '20%',
        address: 'No. 189, Grove St, Los Angeles',
      },
      {
        id: 2,
        date: '2016-05-04',
        num: '30%',
        name: 'wangxiaohu2',
        address: 'No. 189, Grove St, Los Angeles',
      },
      {
        id: 3,
        date: '2016-05-01',
        num: '10%',
        name: 'wangxiaohu3',
        address: 'No. 189, Grove St, Los Angeles',
        hasChildren: true
      },
      {
        id: 4,
        date: '2016-05-03',
        name: 'wangxiaohu4',
        address: 'No. 189, Grove St, Los Angeles',
      },
    ],
    total: 0,
    listQuery: defaultData(),
  })
  const page = reactive({
    current: 1,
    size: 20
  })
  const warZoneList = [
    { id: 1, name: '东南战区' },
    { id: 2, name: '西北战区' },
    { id: 3, name: '东北战区' },
  ]
  const dealList = [
    { id: 1, name: '东南战区' },
    { id: 2, name: '西北战区' },
    { id: 3, name: '东北战区' },
  ]

  // 获取日期搜索
  const getDateList = (dateList, type) => {
    state.listQuery.dateList = dateList
    state.listQuery.dateType = type

  }

  // 懒加载
  const load = (row, treeNode: unknown, resolve: (date) => void) => {
    setTimeout(() => {
      resolve([
        {
          id: 31,
          date: '2016-05-01',
          name: '懒加载',
          address: 'No. 189, Grove St, Los Angeles',
        },
        {
          id: 32,
          date: '2016-05-01',
          name: '懒加载',
          address: 'No. 189, Grove St, Los Angeles',
        },
      ])
    }, 1000)
  }

  // 初始化序号
  const pushIndex = () => {
    state.tableData.forEach((i, index) => {
      i.index = index + 1
    })
    console.log(789)
  }
  // 获取编号
  const getIdex = (index) => {
    // console.log("🚀 ~ file: useWarZone.ts:62 ~ getIdex ~ index:", state.tableData[index])
    // if (state.tableData[index]) {
    //   state.tableData[index].index = index + 1
    //   return state.tableData[index].index
    // } else {
    //   return ''
    // }

  }
  // 排序更新序号
  const sortChange = (column, prop, order) => {
    // console.log("🚀 ~ file: useWarZone.ts:66 ~ sortChange ~ e:", column, prop, order)

  }
  const rowClassName = (row, rowIndex) => {
    console.log("🚀 ~ file: useWarZone.ts:77 ~ rowClassName ~ row, rowIndex:", row, rowIndex)

  }


  // 查询
  const onSearch = () => {
    page.current = 1
  }

  // 重置
  const onReset = () => {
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

  // 监听年份选择
  watch(() => [state.listQuery.yearStart, state.listQuery.yearEnd], (nVal) => {
    const start = nVal[0] ? new Date(nVal[0]).getTime() : ''
    const end = nVal[1] ? new Date(nVal[1]).getTime() : ''
    if (start && end && start > end) {
      state.listQuery.yearEnd = ''
    }
  })
  return {
    state,
    page,
    warZoneList,
    sizeChange,
    handleCurrentChange,
    onSearch,
    onReset,
    pushIndex,
    sortChange,
    getIdex,
    rowClassName,
    getDateList,
    load,
    dealList
  }


}
export default useWarZone