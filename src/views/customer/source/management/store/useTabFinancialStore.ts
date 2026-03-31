/*
 * @Description: 金融Tab store TODO:del
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-07 10:32:42
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2022-12-06 16:28:19
 */
import { defineStore } from 'pinia'
import { ElMessage, ElMessageBox } from 'element-plus'
import useTableColumns from '@/hook/useTableColumns'
import { useSearchStore } from '@/views/customer/source/management/store/useSearchStore'
import * as api from '@/api/customer'
import * as columnApi from '@/api/tableColumns'
import type { Ref } from 'vue'

// 列表配置项
const TABLE_COLUMNS_TYPE = 'tab_financial_info'
const { columnList, initTableColumns } = useTableColumns()

export const useTabFinancialStore = defineStore('customerTabFinancialStore', () => {
  const tabFinancialState = reactive({
    maxHeight: 0,
    total: 0,
    tableData: [],
  })

  /**
   * 设置表格高度
   * @param {(number | Ref<number>)} height
   */
  function setMaxHeight(height: number | Ref<number>) {
    tabFinancialState.maxHeight = unref(height)
  }

  /**
   * 初始化列表配置项
   */
  function initColumns() {
    initTableColumns(TABLE_COLUMNS_TYPE)
  }

  // 转换tag样式
  const formatTags = (tags: number[]) => {
    // enumMap['标签']
  }

  /**
   * 列表REQ
   */
  const getList = async () => {
    const { searchState } = useSearchStore()
    console.log('params:', searchState.tabFinancialSearch)
    const res: any = await api.getCustomerTabFinancial(searchState.tabFinancialSearch)
    tabFinancialState.tableData = res?.data || []
    tabFinancialState.total = res?.total || 0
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
    tabFinancialState,
    setMaxHeight,
    initColumns,
    getList,
    requestColumnsChange,
  }
})
