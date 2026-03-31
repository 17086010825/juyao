
import { nanoid } from '@/utils/uuid'
import * as api from "@/api/dataStatistics"
import { stat } from "fs"
const useDepartment = () => {
  const defaultData = () => {
    return {
      dateList: [],
      dateType: 0,
      deptArea: '',
      deptIdList: null,
      sort: ''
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
  const deptList = ref([])

  // 获取部门列表
  const getList = async () => {
    const res = await api.pageDepts({ ...state.listQuery, ...page })
    state.tableData = (res.data || []).map(i => {
      return {
        ...i,
        hasChildren: true,
        uuid: nanoid(),
      }

    })
    state.total = res.total
  }

  // 获取部门下拉列表(搜索项)
  const getDeptList = async () => {
    const data = {

    }
    const res = await await api.listZoneDepts(data)
  }

  // 初始化序号
  const pushIndex = () => {
    state.tableData.forEach((i, index) => {
      i.index = index + 1
    })
  }

  // 获取日期搜索
  const getDateList = (dateList, type) => {
    state.listQuery.dateList = dateList
    state.listQuery.dateType = type

  }
  // 获取行政区搜索
  const getArea = (area) => {
    state.listQuery.deptArea = area
  }
  // 排序更新序号
  const sortChange = (column, prop, order) => {
    const symbol = column.order === 'descending' ? '-' : '+'
    state.listQuery.sort = symbol + column.prop
    getList()
  }

  // 懒加载
  const load = async (row, treeNode: unknown, resolve: (date) => void) => {
    const data = {
      dateType: state.listQuery.dateType,
      dateList: state.listQuery.dateList,
      deptId: row.deptId
    }
    const res: any = await api.deptUsers(data)
    const nodes = (res.data || []).map((v) => ({ ...v, uuid: nanoid(), hasChildren: false }))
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
  // 获取部门列表
  watch(() => [state.listQuery.dateType, state.listQuery.dateList], (nVal) => {
    // if (nVal[1].length > 0) {
    //   getFamily({ dateType: nVal[0], dateList: nVal[1] })
    // }
  })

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
    load,
    getDateList,
    getArea
  }


}
export default useDepartment