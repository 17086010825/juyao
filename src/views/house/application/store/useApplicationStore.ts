import { defineStore } from 'pinia'
import { ElMessage, ElMessageBox } from 'element-plus'
import { pageMyData } from '@/api/house/otherApi'
export const useApplicationStore = defineStore('application', () => {
  const defaultData = () => {
    return {
      houseType: '',
      approvalType: '',
      codeDeal: '',
      auditState: '',
      auditDate: [], //审核时间
      applicantDate: [], //申请时间
      userId: [], //申请人数组
      applicantUserId: '', //申请人id
      deptId: [], //申请人部门数组
      applicantDeptId: '', //申请人部门id
    }
  }
  const appState = reactive({
    loading: false,
    total: 0,
    tableData: [],
  })
  const page = reactive({
    current: 1,
    size: 20,
  })
  const searchParams = reactive(defaultData())

  /* 获取列表 */
  const getList = async () => {
    const res = await pageMyData({ ...page, ...searchParams })
    appState.tableData = res.data || []
    appState.total = res.total
  }

  /* 查询 */
  const onSearch = () => {
    page.current = 1
    getList()
  }

  /* 重置 */
  const onReset = () => {
    Object.assign(searchParams, defaultData())
    getList()
  }

  /* 分页 */
  const handleCurrentChange = (current) => {
    page.current = current
    getList()
  }
  const sizeChange = (size) => {
    page.size = size
    page.current = 1
    getList()
  }
  // 监听申请人
  watch(
    () => searchParams.userId,
    (nVal) => {
      const len = nVal.length
      searchParams.applicantUserId = nVal[len - 1]
    }
  )
  // 监听申请人部门
  watch(
    () => searchParams.deptId,
    (nVal) => {
      const len = nVal.length
      searchParams.applicantDeptId = nVal[len - 1]
    }
  )

  return {
    appState,
    page,
    searchParams,
    handleCurrentChange,
    sizeChange,
    onSearch,
    onReset,
    getList,
  }
})
