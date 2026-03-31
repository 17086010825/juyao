/*
 * @Description: 租房Store TODO:del
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-07 09:21:58
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2022-12-06 16:16:00
 */
import { defineStore } from 'pinia'
import { ElMessage, ElMessageBox } from 'element-plus'
import useTableColumns from '@/hook/useTableColumns'
import { useSearchStore } from '@/views/customer/source/management/store/useSearchStore'
import * as api from '@/api/customer'
import * as columnApi from '@/api/tableColumns'
import type { Ref } from 'vue'

// 列表配置项
const TABLE_COLUMNS_TYPE = 'tab_rent_info'
const { columnList, initTableColumns } = useTableColumns()

export const useTabRentStore = defineStore('customerTabRentStore', () => {
  const tabRentState = reactive({
    maxHeight: 0,
    total: 0,
    tableData: [],
  })

  /**
   * 设置表格高度
   * @param {(number | Ref<number>)} height
   */
  function setMaxHeight(height: number | Ref<number>) {
    tabRentState.maxHeight = unref(height)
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
    console.log('params:', searchState.tabRentSearch)
    const res: any = await api.getCustomerTabRent(searchState.tabRentSearch)
    tabRentState.tableData = res?.data || []
    tabRentState.total = res?.total || 0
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
    tabRentState,
    setMaxHeight,
    initColumns,
    getList,
    requestColumnsChange,
  }
})
