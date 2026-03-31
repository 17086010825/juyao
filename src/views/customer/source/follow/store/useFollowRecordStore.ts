/*
 * @Description: 跟进记录
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-21 14:03:26
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-10 08:54:31
 */
import type { Ref } from 'vue'
import type * as CustomerType from '@/views/customer/source/follow/types'
import { defineStore } from 'pinia'
import { ElMessage, ElMessageBox } from 'element-plus'
import useEnum from '@/hook/useEnum'
import useTableColumns from '@/hook/useTableColumns'
import * as api from '@/api/customer'
import * as columnApi from '@/api/tableColumns'

// 列表配置项
const TABLE_COLUMNS_TYPE = 'guest_info_follow'
const { columnList, initTableColumns } = useTableColumns()
const { initEnum, enumMap, getEnumName } = useEnum()

export const useFollowRecordStore = defineStore('customerFollowRecordStore', () => {
  const defaultSearchParams = () => {
    return {
      current: 1,
      size: 10,
      sort: null,
      demandId: null,
      // 客户名称
      guestName: null,
      // 客户电话
      guestTel: null,
      // 跟进方式
      followType: null,
      // 跟进人
      followBroker: [],
      followBrokers: [],
      // 跟进时间
      followTime: [],
    }
  }

  const followRecordState = reactive({
    total: 0,
    maxHeight: 0,
    tableData: [],
    search: defaultSearchParams() as CustomerType.FollowRecordSearch,
  })

  /**
   * 设置表格高度
   * @param {(number | Ref<number>)} height
   */
  function setMaxHeight(height: number | Ref<number>) {
    followRecordState.maxHeight = unref(height)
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
    followRecordState.search.current = current
    getList()
  }

  /**
   * 分页：切每页条数
   * @param {number} size
   */
  function handleSizeChange(size: number) {
    followRecordState.search.size = size
    getList()
  }

  /**
   * 搜索
   */
  function handleSearch() {
    followRecordState.search.current = 1
    getList()
  }

  /**
   * 重置查询条件
   */
  function handleReset() {
    followRecordState.search = defaultSearchParams()
  }

  /**
   * 列排序
   * @param {*} row
   */
  function handleSortChange(row) {
    const sortField = row.order ? (row.order === 'ascending' ? `+${row.prop}` : `-${row.prop}`) : null
    followRecordState.search.sort = sortField
    getList()
  }

  /**
   * 列表REQ
   */
  const getList = async () => {
    const res: any = await api.getFollowRecordList(followRecordState.search)
    followRecordState.tableData = res?.data || []
    followRecordState.total = res?.total || 0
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
    getList,
    initEnums,
    initColumns,
    setMaxHeight,
    handleReset,
    handleSearch,
    handleSizeChange,
    followRecordState,
    handleCurrentChange,
    requestColumnsChange,
    handleSortChange,
  }
})
