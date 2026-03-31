/*
 * @Description:无效池 tab store TODO:del
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-07 14:39:07
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2022-12-07 09:16:48
 */
import type { Ref } from 'vue'
import type * as CustomerType from '@/views/customer/source/management/types'
import { defineStore } from 'pinia'
import { ElMessage, ElMessageBox } from 'element-plus'
import useTableColumns from '@/hook/useTableColumns'
import { useSearchStore } from '@/views/customer/source/management/store/useSearchStore'
import * as api from '@/api/customer'
import * as columnApi from '@/api/tableColumns'

// 列表配置项
const TABLE_COLUMNS_TYPE = 'tab_invalid_info'
const { columnList, initTableColumns } = useTableColumns()

export const useTabInvalidStore = defineStore('customerTabInvalidStore', () => {
  const tabInvalidState = reactive({
    maxHeight: 0,
    total: 0,
    tableData: [],
    checkedIds: [],
    // 分配dialog
    allocationDialog: {
      id: null,
      type: null,
      visible: false,
    },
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

  /**
   * 认领confirm
   * @param {string} id
   */
  function handleConfirmApply(id: string) {
    ElMessageBox.confirm('是否确认认领?', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    })
      .then(() => {
        requestApply(id)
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
    if (selection.map((v) => v.id).includes(row.id)) {
      tabInvalidState.checkedIds.push(row.id)
    } else {
      const removeIndex = tabInvalidState.checkedIds.findIndex((v) => v.id === row.id)
      tabInvalidState.checkedIds.splice(removeIndex, 1)
    }
  }

  /**
   * 打开 分配需求弹窗
   * @param {CustomerType.TabInvalidTableRow} row
   */
  function openAllocationDialog(dialog: CustomerType.AllocationDialog) {
    tabInvalidState.allocationDialog.id = dialog?.row?.id ?? null
    tabInvalidState.allocationDialog.type = dialog.type
    tabInvalidState.allocationDialog.visible = true
  }

  /**
   * 关闭 分配需求弹窗
   */
  function closeAllocationDialog() {
    tabInvalidState.allocationDialog.id = null
    tabInvalidState.allocationDialog.type = null
    tabInvalidState.allocationDialog.visible = false
  }

  /**
   * 提交分配
   * @param {CustomerType.AllocationDialogType} type
   */
  function handleSubmitAllocation(data: CustomerType.AllocationDialogSubmit) {
    if (data.type === 'single') {
      requestSubmitAllocation(data.form)
    } else if (data.type === 'batch') {
      requestSubmitBatchAllocation(data.form)
    }
  }

  /**
   * 列表REQ
   */
  const getList = async () => {
    const { searchState } = useSearchStore()
    console.log('params:', searchState.tabInvalidSearch)
    const res: any = await api.getCustomerTabInvalid(searchState.tabInvalidSearch)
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
  const requestApply = async (id: string) => {
    await api.customerApplyFromInvalid(id)
    ElMessage.success('操作成功!')
    getList()
  }

  /**
   *批量认领REQ
   */
  const requestBatchApply = async () => {
    console.log('params:', tabInvalidState.checkedIds)
    await api.customerBatchApplyFromInvalid(tabInvalidState.checkedIds)
    ElMessage.success('操作成功!')
    getList()
  }

  /**
   * 分配REQ
   * @param {CustomerType.AllocationDialogForm} form
   */
  const requestSubmitAllocation = async (form: CustomerType.AllocationDialogForm) => {
    await api.customerAllocationFromInvalid(form)
    ElMessage.success('操作成功!')
    closeAllocationDialog()
    getList()
  }

  /**
   * 批量分配REQ TODO:新起一个请求
   * @param {CustomerType.AllocationDialogForm} form
   */
  const requestSubmitBatchAllocation = async (form: CustomerType.AllocationDialogForm) => {
    console.log('params:', tabInvalidState.checkedIds)
    await api.customerAllocationFromInvalid(form)
    ElMessage.success('操作成功!')
    closeAllocationDialog()
    getList()
  }

  return {
    columnList,
    tabInvalidState,
    setMaxHeight,
    initColumns,
    handleConfirmApply,
    requestBatchApply,
    openAllocationDialog,
    closeAllocationDialog,
    handleSelect,
    handleSubmitAllocation,
    getList,
    requestColumnsChange,
    requestSubmitAllocation,
    requestSubmitBatchAllocation,
  }
})
