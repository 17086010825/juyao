import { darken } from '@pureadmin/theme/dist/browser-utils'

// 业务审核函数
import { defineStore } from 'pinia'
import { ElMessage, ElMessageBox } from 'element-plus'
import * as api from '@/api/house/otherApi'
export const useProcessStore = defineStore('process', () => {
  const defaultData = () => {
    return {
      houseType: '',
      auditDate: [],
      approvalType: '',
      codeDeal: '',
      userId: [], //申请人id数组
      applicantUserId: '', //申请人id
      deptId: [], //部门id数组
      applicantDeptId: '', //部门id
      applicantDate: [], //申请时间
      processId: [], //审核人
    }
  }
  const processState = reactive({
    loading: false,
    total: 0,
    tableData: [],
    listQuery: defaultData(),
    rejectDialog: false,
    rejectData: {},
  })
  const page = reactive({
    status: 99,
    auditState: '',
    current: 1,
    size: 20,
  })

  /* 获取列表 */
  const getList = async () => {
    processState.loading = true
    const res: any = await api.houseSecondAuditsPage({ ...page, ...processState.listQuery }).catch(() => {
      processState.loading = false
    })
    processState.tableData = res.data || []
    processState.total = res.total
    processState.loading = false
  }

  /* 查询 */
  const onSearch = () => {
    page.current = 1
    getList()
  }

  /* 重置 */
  const onReset = () => {
    processState.listQuery = defaultData()
    getList()
  }

  /* 通过 ，驳回*/
  const adoptReject = (type, row) => {
    if (type === 'adopt') {
      adopt(row)
    } else {
      processState.rejectData = row
      processState.rejectDialog = true
    }
  }
  /* 通过接口 */
  const adopt = (row) => {
    ElMessageBox.confirm('是否通过此条审核?', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    }).then(() => {
      api.houseSecondAuditsPass(row.id, row.version).then(() => {
        ElMessage.success('通过成功')
        processState.rejectDialog = false
        getList()
      })
    })
  }
  /* 提交驳回原因 */
  const onReject = (reason) => {
    console.log('🚀 ~ file: useProcessStore.ts:82 ~ onReject ~ reason', reason.content)
    const row = processState.rejectData
    api.houseSecondAuditsReject(row.id, row.version, { rejectCause: reason.content }).then((res) => {
      ElMessage.success('驳回成功')
      processState.rejectDialog = false
      getList()
    })
  }

  /* 分页 */
  const handleCurrentChange = (current) => {
    page.current = current
    getList()
  }
  const sizeChange = (size) => {
    page.current = 1
    page.size = size
    getList()
  }
  // 监听审核状态
  watch(
    () => page.status,
    (nVal) => {
      page.auditState = nVal === 99 ? '' : nVal
      getList()
    }
  )
  // 监听申请人查询
  watch(
    () => processState.listQuery.userId,
    (nVal) => {
      const len = nVal.length
      processState.listQuery.applicantUserId = nVal[len - 1]
    }
  )
  // 监听申请人部门查询
  watch(
    () => processState.listQuery.deptId,
    (nVal) => {
      console.log('🚀 ~ file: useProcessStore.ts:129 ~ useProcessStore ~ nVal', nVal)

      const len = nVal.length
      processState.listQuery.applicantDeptId = nVal[len - 1]
    }
  )

  return {
    processState,
    page,
    handleCurrentChange,
    sizeChange,
    onSearch,
    onReset,
    getList,
    adoptReject,
    onReject,
  }
})
