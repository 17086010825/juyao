import type { Ref } from 'vue'
import type * as ApplyType from '@/views/personnel/salary/apply/types'
import { ElMessage, ElMessageBox } from 'element-plus'
import * as api from '@/api/salary'
import * as columnApi from '@/api/tableColumns'
import useEnum from '@/hook/useEnum'
import useTableColumns from '@/hook/useTableColumns'

const { initEnum, enumMap } = useEnum()

const useList = (openDialog) => {
  const defaultSearchParams = () => {
    return {
      current: 1,
      size: 10,
      sort: null,
      applyUserId: null,
      applyUserIdList: [],
      checkState: null,
      applyCode: null,
      applyType: null,
      applyTimes: [],
      dealCode: null,
      businessVoucherCode: null,
    } as ApplyType.ListSearch
  }

  const listState = reactive({
    maxHeight: 0,
    total: 0,
    tableData: [],
    search: defaultSearchParams(),
  })

  /**
   * 设置表格高度
   * @param {(number | Ref<number>)} height
   */
  function setMaxHeight(height: number | Ref<number>) {
    listState.maxHeight = unref(height)
  }

  // 初始化下拉配置项
  async function initEnums() {
    await initEnum()
  }

  /**
   * 分页：切页
   * @param {number} current
   */
  function handleCurrentChange(current: number) {
    listState.search.current = current
    getList()
  }

  /**
   * 分页：切每页条数
   * @param {number} size
   */
  function handleSizeChange(size: number) {
    listState.search.size = size
    getList()
  }

  /**
   * 搜索
   */
  function handleSearch() {
    listState.search.current = 1
    getList()
  }

  /**
   * 重置查询条件
   */
  function handleReset() {
    listState.search = defaultSearchParams()
  }

  /**
   * 撤回操作
   */
  function handleWithdraw(row) {
    ElMessageBox.confirm(`是否执行撤回操作?`, '提示', {
      distinguishCancelAndClose: true,
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    })
      .then(async() => {
        await api.applyWithdraw(row.id)
        ElMessage.success('操作成功!')
        getList()
      })
      .catch(() => ({}))
  }

  /**
   * 列排序
   * @param {*} row
   */
  function handleSortChange(row) {
    const sortField = row.order
      ? row.order === 'ascending'
        ? `+${row.prop}`
        : `-${row.prop}`
      : null
    listState.search.sort = sortField
    getList()
  }

  /**
   * 列表REQ
   */
  const getList = async () => {
    const res: any = await api.getWageApplyList(listState.search)
    listState.tableData = res?.data || []
    listState.total = res?.total || 0
  }

  /**
   * 撤回Req
   */
  const requestApplyWithdraw = async (id: string) => {
    await api.applyWithdraw(id)
    ElMessage.success('操作成功!')
    getList()
  }

  const init = async () => {
    await initEnums()
    getList()
  }

  return {
    init,
    enumMap,
    listState,
    setMaxHeight,
    refresh: getList,
    handleCurrentChange,
    handleSizeChange,
    handleSearch,
    handleReset,
    handleSortChange,
    handleWithdraw,
  }
}

export default useList
