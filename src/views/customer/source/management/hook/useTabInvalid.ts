/*
 * @Description: 无效池Tab hook
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-12-07 09:17:09
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-09 16:18:40
 */
import type { Ref } from 'vue'
import type * as CustomerType from '@/views/customer/source/management/types'
import { ElMessage, ElMessageBox } from 'element-plus'
import * as api from '@/api/customer'
import * as columnApi from '@/api/tableColumns'
import useEnum from '@/hook/useEnum'
import useTableColumns from '@/hook/useTableColumns'

// 列表配置项
const TABLE_COLUMNS_TYPE = 'guest_info_invalid_pond'
const { columnList, initTableColumns } = useTableColumns()
const { initEnum, enumMap } = useEnum()

const useTabInvalid = () => {
  const defaultSearchParams = () => {
    return {
      current: 1,
      size: 10,
      sort: null,
      // 客源信息
      guestInfo: null,
      // 需求类型
      demandType: [],
      // 原维护人
      firstBrokerId: [],
      // 原维护人ids
      firstBrokerIds: [],
      // 无效原因
      inPondInvalidType: null,
      // 进池时间
      inPondTime: [] as string[],
      // 无效池级别
      deptId: null,
      deptIds: [],
      // 公池或私池
      isPrivate: null,
    }
  }

  const tabInvalidState = reactive({
    maxHeight: 0,
    total: 0,
    tableData: [],
    checkedIds: [],
    pondEnum: [],
    search: defaultSearchParams() as CustomerType.TabInvalidSearch,
  })

  /**
   * 设置表格高度
   * @param {(number | Ref<number>)} height
   */
  function setMaxHeight(height: number | Ref<number>) {
    tabInvalidState.maxHeight = unref(height)
  }

  /**
   * 初始化列表配置项
   */
  function initColumns() {
    initTableColumns(TABLE_COLUMNS_TYPE)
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
    tabInvalidState.search.current = current
    getList()
  }

  /**
   * 分页：切每页条数
   * @param {number} size
   */
  function handleSizeChange(size: number) {
    tabInvalidState.search.size = size
    getList()
  }

  /**
   * 搜索
   */
  function handleSearch() {
    tabInvalidState.search.current = 1
    getList()
  }

  /**
   * 重置查询条件
   */
  function handleReset() {
    tabInvalidState.search = defaultSearchParams()
  }

  /**
   * 列排序
   * @param {*} row
   */
  function handleSortChange(row) {
    const sortField = row.order ? (row.order === 'ascending' ? `+${row.prop}` : `-${row.prop}`) : null
    tabInvalidState.search.sort = sortField
    getList()
  }

  // 合并行样式
  function addMergeRowClass(row) {
    let className = ''
    const mergeRows = ['demandDetails', 'createTimeString']
    if (mergeRows.includes(row.fieldName)) {
      if (mergeRows[mergeRows.length - 1] !== row.fieldName) {
        className = 'merge-row'
      }
    }
    return className
  }

  /**
   * 认领confirm
   * @param {string} id
   */
  function handleConfirmApply(row: CustomerType.TableRow) {
    ElMessageBox.confirm('是否确认认领?', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    })
      .then(() => {
        requestApply(row.guestId, row.version)
      })
      .catch()
  }

  /**
   * 勾选表格数据
   * @param {Array<CustomerType.InvalidTableRowType>} selection
   * @param {CustomerType.InvalidTableRowType} row
   */
  function handleSelect(selection: Array<CustomerType.TabInvalidTableRow>, row: CustomerType.TabInvalidTableRow) {
    // 当前勾选row若存在于rows中,则新增勾选，反之取消勾选
    if (selection.map((v) => v.guestId).includes(row.guestId)) {
      tabInvalidState.checkedIds.push(row.guestId)
    } else {
      const removeIndex = tabInvalidState.checkedIds.findIndex((v) => v.guestId === row.guestId)
      tabInvalidState.checkedIds.splice(removeIndex, 1)
    }
  }

  /**
   * 关闭 分配需求弹窗
   */
  function closeAllocationDialog(emits) {
    emits('close')
  }

  /**
   * 列表REQ
   */
  const getList = async () => {
    console.log('params::::>>>', tabInvalidState.search)
    const res: any = await api.getCustomerTabInvalid(tabInvalidState.search)
    tabInvalidState.tableData = res?.data || []
    tabInvalidState.total = res?.total || 0
  }

  /**
   * 更新列表配置项
   * @param {TableColumnsType[]} columnsList
   */
  const requestColumnsChange = async (columnsList: TableColumnsType[]) => {
    console.log('params:', columnsList)
    await columnApi.updateMenuColumns(TABLE_COLUMNS_TYPE, columnsList)
    ElMessage.success('操作成功!')
    initColumns()
    getList()
  }

  /**
   * 认领REQ
   * @param {string} id
   */
  const requestApply = async (id: string, version: number) => {
    await api.customerApplyFromInvalid(id, version)
    ElMessage.success('操作成功!')
    getList()
  }

  /**
   *批量认领REQ
   */
  const requestBatchApply = async () => {
    console.log('params:', { ids: tabInvalidState.checkedIds })
    await api.customerBatchApplyFromInvalid({ ids: tabInvalidState.checkedIds })
    ElMessage.success('操作成功!')
    getList()
  }

  return {
    enumMap,
    columnList,
    tabInvalidState,
    initEnums,
    initColumns,
    setMaxHeight,
    getList,
    requestColumnsChange,
    handleCurrentChange,
    handleSizeChange,
    handleSearch,
    handleReset,
    addMergeRowClass,
    handleConfirmApply,
    requestBatchApply,
    closeAllocationDialog,
    handleSelect,
    handleSortChange,
  }
}

export default useTabInvalid
