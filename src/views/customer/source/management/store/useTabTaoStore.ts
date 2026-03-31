/*
 * @Description:淘宝池 tab store
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-09 17:09:08
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2022-11-10 08:54:53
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
const TABLE_COLUMNS_TYPE = 'tab_tao_info'
const { columnList, initTableColumns } = useTableColumns()

export const useTabTaoStore = defineStore('customerTabTaoStore', () => {
  const tabTaoState = reactive({
    maxHeight: 0,
    total: 0,
    tableData: [],
    checkedIds: [],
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
    tabTaoState.maxHeight = unref(height)
  }

  /**
   * 初始化列表配置项
   */
  function initColumns() {
    initTableColumns(TABLE_COLUMNS_TYPE)
  }

  /**
   * 勾选表格数据
   * @param {Array<CustomerType.InvalidTableRowType>} selection
   * @param {CustomerType.InvalidTableRowType} row
   */
  function handleSelect(selection: Array<CustomerType.TabTaoTableRow>, row: CustomerType.TabTaoTableRow) {
    // 当前勾选row若存在于rows中,则新增勾选，反之取消勾选
    if (selection.map((v) => v.id).includes(row.id)) {
      tabTaoState.checkedIds.push(row.id)
    } else {
      const removeIndex = tabTaoState.checkedIds.findIndex((v) => v.id === row.id)
      tabTaoState.checkedIds.splice(removeIndex, 1)
    }
  }

  /**
   * 淘宝缺人框
   * @param {CustomerType.TabTaoTableRow} row
   */
  function handleTaoBaoConfirm(row: CustomerType.TabTaoTableRow) {
    ElMessageBox.confirm('是否确认淘宝?', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    })
      .then(() => {
        requestTaoBao(row.id)
      })
      .catch()
  }

  /**
   * 打开 分配需求弹窗
   * @param {CustomerType.TabInvalidTableRow} row
   */
  function openAllocationDialog(dialog: CustomerType.AllocationDialog) {
    tabTaoState.allocationDialog.id = dialog?.row?.id ?? null
    tabTaoState.allocationDialog.type = dialog.type
    tabTaoState.allocationDialog.visible = true
  }

  /**
   * 关闭 分配需求弹窗
   */
  function closeAllocationDialog() {
    tabTaoState.allocationDialog.id = null
    tabTaoState.allocationDialog.type = null
    tabTaoState.allocationDialog.visible = false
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
    console.log('params:', searchState.tabTaoSearch)
    const res: any = await api.getCustomerTabInvalid(searchState.tabTaoSearch)
    tabTaoState.tableData = res?.data || []
    tabTaoState.total = res?.total || 0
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
   * 淘宝REQ
   * @param {string} id
   */
  const requestTaoBao = async (id: string) => {
    console.log('params:', id)
    await api.customerSetTaoBao(id)
    ElMessage.success('操作成功!')
    getList()
  }

  /**
   * 批量淘宝
   */
  const requestBatchTaoBao = async () => {
    console.log('params:', tabTaoState.checkedIds)
    await api.customerBatchTaoBao(tabTaoState.checkedIds)
    ElMessage.success('操作成功!')
    getList()
  }

  /**
   * 单个分配REQ
   * @param {CustomerType.AllocationDialogForm} form
   */
  const requestSubmitAllocation = async (form: CustomerType.AllocationDialogForm) => {
    await api.customerTaoBaoAllocation(form)
    ElMessage.success('操作成功!')
    closeAllocationDialog()
    getList()
  }

  /**
   * 批量分配REQ
   * @param {CustomerType.AllocationDialogForm} form
   */
  const requestSubmitBatchAllocation = async (form: CustomerType.AllocationDialogForm) => {
    console.log('params:', tabTaoState.checkedIds, form)
    await api.customerTaoBaoBatchAllocation(form)
    ElMessage.success('操作成功!')
    closeAllocationDialog()
    getList()
  }

  return {
    tabTaoState,
    columnList,
    setMaxHeight,
    initColumns,
    handleSelect,
    handleTaoBaoConfirm,
    openAllocationDialog,
    closeAllocationDialog,
    handleSubmitAllocation,
    requestBatchTaoBao,
    getList,
    requestColumnsChange,
  }
})
