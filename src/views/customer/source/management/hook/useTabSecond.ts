/*
 * @Description: 买二手Tab hook
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-12-06 15:07:22
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-26 10:02:20
 */
import type { Ref } from 'vue'
import type * as CustomerType from '@/views/customer/source/management/types'
import { ElMessage } from 'element-plus'
import * as api from '@/api/customer'
import * as columnApi from '@/api/tableColumns'
import useEnum from '@/hook/useEnum'
import useTableColumns from '@/hook/useTableColumns'

// 列表配置项
const TABLE_COLUMNS_TYPE = 'guest_info_second'
const { columnList, initTableColumns } = useTableColumns()
const { initEnum, enumMap } = useEnum()

const useTabSecond = () => {
  const defaultSearchParams = () => {
    return {
      current: 1,
      size: 10,
      sort: null,
      // 客户意愿
      demandLevelList: [],
      // 标签
      demandLabelList: [],
      // 维护情况
      maintainDays: null,
      // 客源信息
      guestInfo: null,
      // 委托时间
      createTimeList: [] as string[],
      // 心里价位
      priceCode: null,
      priceMix: null,
      XLJW: null,
      // 建筑面积
      areaCode: null,
      areaMix: null,
      JZMJ: null,
      // 意向居室
      roomList: [],
      // 最近带看
      lookTimeList: [] as string[],
      // 维护人
      createByList: [],
      // 维护人ids
      createByLists: [],
    }
  }

  const tabSecondState = reactive({
    maxHeight: 0,
    total: 0,
    tableData: [],
    checkedList: [],
    search: defaultSearchParams() as CustomerType.TabSecondSearch,
  })

  /**
   * 设置表格高度
   * @param {(number | Ref<number>)} height
   */
  function setMaxHeight(height: number | Ref<number>) {
    tabSecondState.maxHeight = unref(height)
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
    tabSecondState.search.current = current
    getList()
  }

  /**
   * 分页：切每页条数
   * @param {number} size
   */
  function handleSizeChange(size: number) {
    tabSecondState.search.size = size
    getList()
  }

  /**
   * 搜索
   */
  function handleSearch() {
    tabSecondState.search.current = 1
    getList()
  }

  /**
   * 重置查询条件
   */
  function handleReset() {
    tabSecondState.search = defaultSearchParams()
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
    tabSecondState.search.sort = sortField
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
        tabSecondState.search.priceCode = row.code
        tabSecondState.search.priceMix = { min: row.min, max: row.max }
        tabSecondState.search.XLJW = row.code ? row.codeName : row.mixName
        break
      // 建筑面积
      case 'JZMJ':
        tabSecondState.search.areaCode = row.code
        tabSecondState.search.areaMix = { min: row.min, max: row.max }
        tabSecondState.search.JZMJ = row.code ? row.codeName : row.mixName
        break
    }
  }

  // 合并行样式
  function addMergeRowClass(row) {
    let className = ''
    const mergeRows = [
      'demandLevel',
      'demandScore',
      'demandLabel',
      'entrustTime',
      'maintainDays',
      'lookTime',
      'guestInfoDetail',
    ]
    if (mergeRows.includes(row.fieldName)) {
      if (mergeRows[mergeRows.length - 1] !== row.fieldName) {
        className = 'merge-row'
      }
    }
    return className
  }

  /**
   * 勾选表格数据
   * @param {Array<CustomerType.TableRow>} selection
   * @param {CustomerType.TableRow} row
   */
  function handleSelect(
    selection: Array<CustomerType.TableRow>,
    row: CustomerType.TableRow,
  ) {
    // 当前勾选row若存在于rows中,则新增勾选，反之取消勾选
    if (selection.map((v) => v.id).includes(row.id)) {
      tabSecondState.checkedList.push(row.id)
    } else {
      const removeIndex = tabSecondState.checkedList.findIndex(
        (v) => v.id === row.id,
      )
      tabSecondState.checkedList.splice(removeIndex, 1)
    }
  }

  // 全部勾选
  function handleSelectAll(selection: Array<CustomerType.TableRow>) {
    tabSecondState.checkedList = selection.map((v) => v.id) || []
  }

  // 批量转移操作
  function handleBatchTransfer(openDialog, row) {
    if (tabSecondState.checkedList?.length === 0) {
      return ElMessage.error('请先选择要勾选的客源,在进行转移操作!')
    }
    openDialog('transferCustomerDialog', row)
  }

  /**
   * 列表REQ
   */
  const getList = async () => {
    console.log('params::::>>>', tabSecondState.search)
    const res: any = await api.getCustomerTabSecond(tabSecondState.search)
    tabSecondState.tableData = res?.data || []
    tabSecondState.total = res?.total || 0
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
    tabSecondState,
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
    handleSelect,
    handleSortChange,
    handleSelectAll,
    handleBatchTransfer,
  }
}

export default useTabSecond
