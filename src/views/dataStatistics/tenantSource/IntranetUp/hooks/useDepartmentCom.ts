
import useDialog from '@/hook/useDialog'
import { nanoid } from '@/utils/uuid'
import * as api from "@/api/dataStatistics"
const useDepartmentCom = () => {
  const { openDialog, closeDialog, dialog } = useDialog()

  const defaultData = () => {
    return {
      dateList: [],//日期选择（数组）
      idList: [],
      dateType: 0,
      deptArea: [],
      sortField: ''
    }
  }
  const state = reactive({
    tableData: [],
    total: 0,
    listQuery: defaultData(),
    totalGuestCount: 0,
    totalSecondCount: 0,
    totalLeaseCount: 0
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
    const res = await api.keyNumberDept({ ...state.listQuery, ...page })
    state.totalGuestCount = res.data[0].totalGuestCount || 0
    state.totalSecondCount = res.data[0].totalSecondCount || 0
    state.totalLeaseCount = res.data[0].totalLeaseCount || 0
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
    const str = column.prop === 'guestAddCount' ? 'guest_add_count' : column.prop === 'secondAddCount' ? 'second_add_count' : column.prop === 'leaseAddCount' ? 'lease_add_count' : ''
    state.listQuery.sortField = symbol + str
    getList()
  }



  // 懒加载
  const load = async (row, treeNode: unknown, resolve: (date) => void) => {
    const data = {
      dateList: state.listQuery.dateList,
      dateType: state.listQuery.dateType,
      deptId: row.id,
      id: row.id,

    }
    const res = await api.keyNumberForPersonListByDeptId(data)
    const nodes = (res.data || []).map(i => {
      return {
        ...i,
        uuid: nanoid(),
        hasChildren: false,
        level: 2
      }
    })
    resolve(nodes)
  }

  // 查看详情
  const lookDetail = (row) => {
    const detailInfo = {
      deptId: null,
      userId: null,
      dateList: state.listQuery.dateList,
      dateType: state.listQuery.dateType,
    }
    if (row.level === 1) {
      // 大区
      detailInfo.deptId = row.id
    }
    if (row.level === 2) {
      // 二级
      detailInfo.deptId = row.deptId
      detailInfo.userId = row.id
    }
    openDialog('DetailDialogVisible', {
      title: row.name,
      detailInfo: detailInfo,
      type: 'dept',
    })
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
    load,
    getDateList,
    getArea,
    openDialog,
    closeDialog,
    dialog,
    lookDetail
  }


}
export default useDepartmentCom