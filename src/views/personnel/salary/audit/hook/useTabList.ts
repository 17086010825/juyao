import type { Ref } from 'vue'
import type * as AuditType from '@/views/personnel/salary/audit/types'
import { ElMessage, ElMessageBox } from 'element-plus'
import useEnum from '@/hook/useEnum'
import * as api from '@/api/salary'
import { log } from 'console'

const { initEnum, enumMap } = useEnum()
const useTabList = (dealType: number) => {
  const defaultSearchParams = () => {
    return {
      current: 1,
      size: 10,
      checkState: null,
      applyUserId: null,
      applyUserIdList: [],
      applyType: null,
      applyCode: null,
      applyTimes: [],
      checkDates: [],
      checkUserId: null,
      checkUserIdList: [],
      dealCode: null,
      businessVoucherCode: null,
    } as AuditType.ListSearch
  }

  const tabState = reactive({
    maxHeight: 0,
    total: 0,
    search: defaultSearchParams(),
    tableData: [],
    checkedList: [],
  })

  // 初始化下拉配置项
  async function initEnums() {
    await initEnum()
  }

  /**
   * 设置表格高度
   * @param {(number | Ref<number>)} height
   */
  function setMaxHeight(height: number | Ref<number>) {
    tabState.maxHeight = unref(height)
  }

  /**
   * 分页：切页
   * @param {number} current
   */
  function handleCurrentChange(current: number) {
    tabState.search.current = current
    getList()
  }

  /**
   * 分页：切每页条数
   * @param {number} size
   */
  function handleSizeChange(size: number) {
    tabState.search.size = size
    getList()
  }

  /**
   * 搜索
   */
  function handleSearch() {
    tabState.search.current = 1
    getList()
  }

  /**
   * 重置查询条件
   */
  function handleReset() {
    tabState.search = defaultSearchParams() as AuditType.ListSearch
  }

  /**
   * 审核通过
   * @param {*} row
   */
  const handlePass = (row: AuditType.TableRow) => {
    ElMessageBox.confirm('确认审核通过吗?', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    })
      .then(async () => {
        await api.auditSalary(row.id)
        ElMessage.success('操作成功!')
        getList()
      })
      .catch(() => ({}))
  }

  /**
   * 获取工资申请审核列表-全部
   */
  const getList = async () => {
    tabState.search.checkState = dealType
    const res: any = await api.getWageApplyAuditList(tabState.search)
    tabState.total = res.total || 0
    tabState.tableData = res.data || []
  }

  const init = () => {
    initEnums()
    getList()
  }

  return {
    init,
    enumMap,
    tabState,
    setMaxHeight,
    handleCurrentChange,
    handleSizeChange,
    handleSearch,
    handleReset,
    refresh: getList,
    handlePass,
  }
}

export default useTabList
