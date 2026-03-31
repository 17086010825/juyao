
import * as api from "@/api/dataStatistics"
import { nanoid } from '@/utils/uuid'

const useClan = () => {
  const defaultData = () => {
    return {
      dateList: [],
      dateType: 0,
      family: '',
      deptIdList: [],
      sort: ''
    }
  }
  const state = reactive({
    tableData: [],
    total: 0,
    listQuery: defaultData(),
  })
  const familyList = ref([])//家族下拉
  const page = reactive({
    current: 1,
    size: 20
  })

  // 获取家族列表
  const getList = async () => {
    const res = await api.pageFamilies({ ...state.listQuery, ...page })
    state.tableData = (res.data || []).map(i => {
      return {
        ...i,
        hasChildren: true,
        uuid: nanoid(),
      }
    })
    state.total = res.total
    pushIndex()
  }

  // 获取家族下拉列表（搜索项）
  const getFamily = (data) => {
    api.families(data).then((res: any) => {
      console.log("🚀 ~ file: useWarZone.ts:47 ~ api.warZoneList ~ res:", res)
      familyList.value = res.data
    })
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
  // 获取日期搜索
  const getDateList = (dateList, type) => {
    state.listQuery.dateList = dateList
    state.listQuery.dateType = type

  }

  // 懒加载
  const load = async (row, treeNode: unknown, resolve: (date) => void) => {
    const data = {
      id: row.id,
      dateType: state.listQuery.dateType,
      dateList: state.listQuery.dateList,
      familyId: row.familyId,
      deptId: row.deptId
    }
    const res: any = await api.listFamilyDepts(data)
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
  // 获取家族列表
  watch(() => [state.listQuery.dateType, state.listQuery.dateList], (nVal) => {
    if (nVal[1].length > 0) {
      getFamily({ dateType: nVal[0], dateList: nVal[1] })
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