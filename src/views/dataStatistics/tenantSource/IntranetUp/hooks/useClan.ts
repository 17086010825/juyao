
import useDialog from '@/hook/useDialog'
import { nanoid } from '@/utils/uuid'
import * as api from "@/api/dataStatistics"
const useClan = () => {
  const { openDialog, closeDialog, dialog } = useDialog()

  const defaultData = () => {
    return {
      dateList: [],//日期选择（数组）
      dateType: 0,
      idList: [],
      sortField: ''
    }
  }
  const state = reactive({
    tableData: [],
    total: 0,
    listQuery: defaultData(),
    familyId: '',
    totalGuestCount: 0,
    totalSecondCount: 0,
    totalLeaseCount: 0

  })
  const page = reactive({
    current: 1,
    size: 20
  })
  const familyList = ref([])

  // 获取列表数据
  const getList = async () => {
    const res = await api.keyNumberFamilyList({ ...state.listQuery, ...page })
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

  // 获取家族下拉列表（搜索项）
  const getFamily = (data) => {
    api.families(data).then((res: any) => {
      familyList.value = res.data
    })
  }
  // 获取日期搜索
  const getDateList = (dateList, type) => {
    state.listQuery.dateList = dateList
    state.listQuery.dateType = type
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
    if (treeNode.level === 0) {
      state.familyId = row.id
    }
    const data = {
      dateList: state.listQuery.dateList,
      dateType: state.listQuery.dateType,
      deptId: row.id,
      familyId: state.familyId,
      id: row.id,

    }
    let nodes
    if (!row.myself) {
      const res = await api.keyNumberFamilyDeptList(data)
      nodes = (res.data || []).map(i => {
        return {
          ...i,
          uuid: nanoid(),
          hasChildren: true,
          level: 2
        }
      })
    }
    else {
      const res = await api.keyNumberForPersonListByDeptId(data)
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

  // 查看详情
  const lookDetail = (row) => {
    const detailInfo = {
      familyId: null,
      deptId: null,
      userId: null,
      dateList: state.listQuery.dateList,
      dateType: state.listQuery.dateType,
    }
    if (row.level === 1) {
      // 大区
      detailInfo.familyId = row.id
    }
    if (row.level === 2) {
      // 二级
      detailInfo.deptId = row.id
      detailInfo.familyId = row.familyId
    }
    if (row.level === 3) {
      // 人员
      detailInfo.userId = row.id
      detailInfo.deptId = row.deptId
      detailInfo.familyId = row.familyId
    }
    openDialog('DetailDialogVisible', {
      title: row.name,
      detailInfo: detailInfo,
      type: 'family',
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
    getDateList,
    openDialog,
    closeDialog,
    dialog,
    lookDetail
  }


}
export default useClan