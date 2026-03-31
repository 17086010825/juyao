/*
 * @Description: 已成交Tab页 hook
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-12-07 08:18:34
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-09 16:10:51
 */
import type { Ref } from 'vue'
import type * as CustomerType from '@/views/customer/source/management/types'
import { ElMessage } from 'element-plus'
import * as api from '@/api/customer'
import * as columnApi from '@/api/tableColumns'
import useEnum from '@/hook/useEnum'
import useTableColumns from '@/hook/useTableColumns'

// 列表配置项
const TABLE_COLUMNS_TYPE = 'guest_info_deal'
const { columnList, initTableColumns } = useTableColumns()
const { initEnum, enumMap } = useEnum()

const useTabTraded = () => {
  const defaultSearchParams = () => {
    return {
      current: 1,
      size: 10,
      sort: null,
      // 客源信息
      guestInfo: null,
      // 标签
      demandLabelList: [],
      // 成交时间
      dealTimeList: [] as string[],
      // 维护人
      createByList: [],
      // 维护人ids
      createByLists: [],
      // 维护人部门
      createDeptIdList: [],
      // 维护人部门
      createDeptIdLists: [],
      // 建筑面积
      areaCode: null,
      areaMix: null,
      JZMJ: null,
      // 建筑面积
      priceCode: null,
      priceMix: null,
      XLJW: null,
      // 意向居室
      roomList: [],
      // 委托时间
      createTimeList: [] as string[],
    }
  }

  const tabTradedState = reactive({
    maxHeight: 0,
    total: 0,
    tableData: [],
    search: defaultSearchParams() as CustomerType.TabTradedSearch,
  })

  /**
   * 设置表格高度
   * @param {(number | Ref<number>)} height
   */
  function setMaxHeight(height: number | Ref<number>) {
    tabTradedState.maxHeight = unref(height)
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
    tabTradedState.search.current = current
    getList()
  }

  /**
   * 分页：切每页条数
   * @param {number} size
   */
  function handleSizeChange(size: number) {
    tabTradedState.search.size = size
    getList()
  }

  /**
   * 搜索
   */
  function handleSearch() {
    tabTradedState.search.current = 1
    getList()
  }

  /**
   * 重置查询条件
   */
  function handleReset() {
    tabTradedState.search = defaultSearchParams()
  }

  /**
   * 列排序
   * @param {*} row
   */
  function handleSortChange(row) {
    const sortField = row.order ? (row.order === 'ascending' ? `+${row.prop}` : `-${row.prop}`) : null
    tabTradedState.search.sort = sortField
    getList()
  }

  /**
   * 处理
   *
   * @param {*} row
   * @param {*} type
   */
  function handleIntervalChange(row, type) {
    switch (type) {
      // 心理价位
      case 'XLJW':
        tabTradedState.search.priceCode = row.code
        tabTradedState.search.priceMix = { min: row.min, max: row.max }
        tabTradedState.search.XLJW = row.code ? row.codeName : row.mixName
        break
      // 建筑面积
      case 'JZMJ':
        tabTradedState.search.areaCode = row.code
        tabTradedState.search.areaMix = { min: row.min, max: row.max }
        tabTradedState.search.JZMJ = row.code ? row.codeName : row.mixName
        break
    }
  }

  // 合并行样式
  function addMergeRowClass(row) {
    let className = ''
    const mergeRows = ['demandLabel', 'entrustTime', 'dealTime', 'guestInfoDetail']
    if (mergeRows.includes(row.fieldName)) {
      if (mergeRows[mergeRows.length - 1] !== row.fieldName) {
        className = 'merge-row'
      }
    }
    return className
  }

  /**
   * 列表REQ
   */
  const getList = async () => {
    console.log('params::::>>>', tabTradedState.search)
    const res: any = await api.getCustomerTabTraded(tabTradedState.search)
    tabTradedState.tableData = res?.data || []
    tabTradedState.total = res?.total || 0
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
    tabTradedState,
    initEnums,
    initColumns,
    setMaxHeight,
    getList,
    requestColumnsChange,
    handleCurrentChange,
    handleSizeChange,
    handleSearch,
    handleReset,
    handleIntervalChange,
    addMergeRowClass,
    handleSortChange,
  }
}

export default useTabTraded
