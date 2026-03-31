/*
 * @Description: 全部Tab页
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-01 08:35:58
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2022-12-06 08:47:53
 */
import { defineStore } from 'pinia'
import { ElMessage, ElMessageBox } from 'element-plus'
import useEnum from '@/hook/useEnum'
import useTableColumns from '@/hook/useTableColumns'
import { useSearchStore } from '@/views/customer/source/management/store/useSearchStore'
import * as api from '@/api/customer'
import * as columnApi from '@/api/tableColumns'
import type { Ref } from 'vue'

// 列表配置项
const TABLE_COLUMNS_TYPE = 'guest_info_all'
const { columnList, initTableColumns } = useTableColumns()
const { initEnum, enumMap } = useEnum()

export const useTabAllStore = defineStore('customerAllStore', () => {
  const tabAllState = reactive({
    maxHeight: 0,
    total: 0,
    tableData: [],
  })

  /**
   * 设置表格高度
   * @param {(number | Ref<number>)} height
   */
  function setMaxHeight(height: number | Ref<number>) {
    tabAllState.maxHeight = unref(height)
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

  // 转换tag样式
  const formatTags = (tags: number[]) => {
    // enumMap['标签']
  }

  /**
   * 列表REQ
   */
  const getList = async () => {
    const { searchState } = useSearchStore()
    console.log('params::::', searchState.tabAllSearch)
    const res: any = await api.getCustomerTabAll(searchState.tabAllSearch)
    tabAllState.tableData = res?.data || []
    tabAllState.total = res?.total || 0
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
    enumMap,
    columnList,
    tabAllState,
    initEnums,
    initColumns,
    setMaxHeight,
    getList,
    requestColumnsChange,
  }
})
