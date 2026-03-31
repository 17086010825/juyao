import { ElMessage } from 'element-plus';
import * as api from "@/api/dataStatistics"
import { nanoid } from '@/utils/uuid'

const useWarZone = () => {
  const defaultData = () => {
    return {
      dateList: [],
      dateType: 0,
      deptIdList: [],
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
  const warZoneList = ref([]) //大区

  // 懒加载
  const load = async (row, treeNode: unknown, resolve: (date) => void) => {
    const data = {
      dateType: state.listQuery.dateType,
      dateList: state.listQuery.dateList,
      deptId: row.deptId
    }
    let nodes
    if (treeNode.level === 0) {
      const res: any = await api.listZoneDepts(data)
      nodes = (res.data || []).map((v) => ({ ...v, uuid: nanoid(), hasChildren: true }))

    }
    if (treeNode.level === '') {
      const res: any = await api.deptUsers(data)
      nodes = (res.data || []).map((v) => ({ ...v, uuid: nanoid(), hasChildren: false }))
    }
    resolve(nodes)
  }

  // 获取列表
  const getList = async () => {
    const res: any = await api.warZoneList({ ...state.listQuery, ...page })
    state.tableData = (res.data || []).map(i => {
      return {
        ...i,
        hasChildren: true,
        uuid: nanoid()
      }
    })
    state.total = res.total
    pushIndex()
  }


  // 获取大区列表（搜索项）
  const getWarZone = (data) => {
    api.personnelZones(data).then((res: any) => {
      warZoneList.value = res.data
    })
  }


  // 获取日期搜索
  const getDateList = (dateList, type) => {
    state.listQuery.dateList = dateList
    state.listQuery.dateType = type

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
    state.listQuery.sort = symbol + column.prop
    getList()
  }


  // 查询
  const onSearch = () => {
    page.current = 1
    getList()
  }

  // 重置
  const onReset = () => {
    console.log('重置查询条件')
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

  watch(() => [state.listQuery.dateType, state.listQuery.dateList], (nVal) => {
    if (nVal[1].length > 0) {
      getWarZone({ dateType: nVal[0], dateList: nVal[1] })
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
    sortChange,
    getDateList,
    load,
    getList
  }


}
export default useWarZone