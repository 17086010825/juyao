/*
 * @Description: 装修 tab store
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-07 13:34:27
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2022-11-07 14:06:55
 */
import { defineStore } from 'pinia'
import { ElMessage, ElMessageBox } from 'element-plus'
import useTableColumns from '@/hook/useTableColumns'
import { useSearchStore } from '@/views/customer/source/management/store/useSearchStore'
import * as api from '@/api/customer'
import * as columnApi from '@/api/tableColumns'
import type { Ref } from 'vue'

// 列表配置项
const TABLE_COLUMNS_TYPE = 'tab_fitment_info'
const { columnList, initTableColumns } = useTableColumns()

export const useTabFitmentStore = defineStore('customerTabFitmentStore', () => {
  const tabFitmentState = reactive({
    maxHeight: 0,
    total: 0,
    tableData: [],
  })

  /**
   * 设置表格高度
   * @param {(number | Ref<number>)} height
   */
  function setMaxHeight(height: number | Ref<number>) {
    tabFitmentState.maxHeight = unref(height)
  }

  /**
   * 初始化列表配置项
   */
  function initColumns() {
    initTableColumns(TABLE_COLUMNS_TYPE)
  }

  /**
   * 列表REQ
   */
  const getList = async () => {
    const { searchState } = useSearchStore()
    console.log('params:', searchState.tabFitmentSearch)
    const res: any = await api.getCustomerTabFitment(searchState.tabFitmentSearch)
    tabFitmentState.tableData = res?.data || []
    tabFitmentState.total = res?.total || 0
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

  return {
    columnList,
    tabFitmentState,
    setMaxHeight,
    initColumns,
    getList,
    requestColumnsChange,
  }
})
