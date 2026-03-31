
import { nanoid } from '@/utils/uuid'
import * as api from '@/api/dataStatistics'
const useClan = () => {
  const defaultData = () => {
    return {
      dateType: 0,//日期类型
      dateList: [],//日期选择（数组）
      dealType: [],
      ids: [],
      sortField: ''
    }
  }
  const state = reactive({
    tableData: [],
    total: 0,
    listQuery: defaultData(),
  })
  const page = reactive({
    current: 1,
    size: 20
  })


  const familyList = ref([])
  // 初始化序号
  const pushIndex = () => {
    state.tableData.forEach((i, index) => {
      i.index = index + 1
    })
  }

  // 获取大区列表（搜索项）
  const getWarZone = (data) => {
    api.families(data).then((res: any) => {
      familyList.value = res.data
    })
  }

  // 获取列表数据
  const getList = async () => {
    const res = await api.yearFamilyList({ ...state.listQuery, ...page })
    state.tableData = (res.data || []).map(i => {
      return {
        ...i,
        hasChildren: true,
        uuid: nanoid(),
        level: 1
      }
    })
    state.total = res.total
    pushIndex()
  }
  // 排序更新序号
  const sortChange = (column, prop, order) => {
    const symbol = column.order === 'descending' ? '-' : '+'
    state.listQuery.sortField = symbol + column.prop
    getList()
  }

  // 获取日期搜索
  const getDateList = (dateList, type) => {
    state.listQuery.dateList = dateList
    state.listQuery.dateType = type

  }


  // 懒加载
  const load = async (row, treeNode: unknown, resolve: (date) => void) => {
    const data = {
      dateList: state.listQuery.dateList,
      dateType: state.listQuery.dateType,
      deptId: row.id,
    }
    let nodes
    // 不是本级部门
    if (!row.myself) {
      const res = await api.yearFamilyChildrenList(data)
      nodes = (res.data || []).map(i => {
        return {
          ...i,
          uuid: nanoid(),
          hasChildren: true,
          level: 2
        }
      })
    } else {
      // 是本级部门
      const res = await api.yearFamilyDeptUsers(data)
      nodes = (res.data || []).map(i => {
        return {
          ...i,
          uuid: nanoid(),
          hasChildren: false,
          level: 3
        }
      })
    }
    resolve(nodes)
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

  // 获取大区下拉列表
  watch(() => [state.listQuery.dateType, state.listQuery.dateList], (nVal) => {
    if (nVal[1].length > 0) {
      getWarZone({ dateType: nVal[0], dateList: nVal[1] })
    }
  })
  return {
    state,
    page,
    familyList,
    sizeChange,
    handleCurrentChange,
    onSearch,
    onReset,
    pushIndex,
    sortChange,
    load,
    getDateList
  }


}
export default useClan