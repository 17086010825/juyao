/*
 * @Description: 金融Tab hook
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-12-06 16:28:40
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-26 10:11:55
 */
import type { Ref } from 'vue'
import type * as CustomerType from '@/views/customer/source/management/types'
import { ElMessage } from 'element-plus'
import * as api from '@/api/customer'
import * as columnApi from '@/api/tableColumns'
import useEnum from '@/hook/useEnum'
import useTableColumns from '@/hook/useTableColumns'

// 列表配置项
const TABLE_COLUMNS_TYPE = 'guest_info_finance'
const { columnList, initTableColumns } = useTableColumns()
const { initEnum, enumMap } = useEnum()

const useTabFinancial = () => {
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
      // 维护人
      createByList: [],
      // 维护人ids
      createByLists: [],
      // 贷款金额
      financeLoanPriceCode: null,
      financeLoanPriceMix: null,
      DKJE: null,
      // 贷款期限
      financeLoanTerm: [],
      // 贷款类型
      financeLoanType: [],
      // 委托时间
      createTimeList: [] as string[],
    }
  }

  const tabFinancialState = reactive({
    maxHeight: 0,
    total: 0,
    tableData: [],
    checkedList: [],
    search: defaultSearchParams() as CustomerType.TabFinancialSearch,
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

  // 初始化下拉配置项
  async function initEnums() {
    await initEnum()
  }

  /**
   * 分页：切页
   * @param {number} current
   */
  function handleCurrentChange(current: number) {
    tabFinancialState.search.current = current
    getList()
  }

  /**
   * 分页：切每页条数
   * @param {number} size
   */
  function handleSizeChange(size: number) {
    tabFinancialState.search.size = size
    getList()
  }

  /**
   * 搜索
   */
  function handleSearch() {
    tabFinancialState.search.current = 1
    getList()
  }

  /**
   * 重置查询条件
   */
  function handleReset() {
    tabFinancialState.search = defaultSearchParams()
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
    tabFinancialState.search.sort = sortField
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
      // 贷款金额
      case 'DKJE':
        tabFinancialState.search.financeLoanPriceCode = row.code
        tabFinancialState.search.financeLoanPriceMix = {
          min: row.min,
          max: row.max,
        }
        tabFinancialState.search.DKJE = row.code ? row.codeName : row.mixName
        break
    }
  }

  // 合并行样式
  function addMergeRowClass(row) {
    let className = ''
    const mergeRows = [
      'demandLevel',
      'demandLabel',
      'entrustTime',
      'maintainDays',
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
      tabFinancialState.checkedList.push(row.id)
    } else {
      const removeIndex = tabFinancialState.checkedList.findIndex(
        (v) => v.id === row.id,
      )
      tabFinancialState.checkedList.splice(removeIndex, 1)
    }
  }

  // 全部勾选
  function handleSelectAll(selection: Array<CustomerType.TableRow>) {
    tabFinancialState.checkedList = selection.map((v) => v.id) || []
  }

  // 批量转移操作
  function handleBatchTransfer(openDialog, row) {
    if (tabFinancialState.checkedList?.length === 0) {
      return ElMessage.error('请先选择要勾选的客源,在进行转移操作!')
    }
    openDialog('transferCustomerDialog', row)
  }

  /**
   * 列表REQ
   */
  const getList = async () => {
    console.log('params::::>>>', tabFinancialState.search)
    const res: any = await api.getCustomerTabFinancial(tabFinancialState.search)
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
    enumMap,
    columnList,
    tabFinancialState,
    initEnums,
    initColumns,
    setMaxHeight,
    getList,
    requestColumnsChange,
    handleCurrentChange,
    handleSizeChange,
    handleSearch,
    handleReset,
    handleSelect,
    handleIntervalChange,
    addMergeRowClass,
    handleSortChange,
    handleSelectAll,
    handleBatchTransfer,
  }
}

export default useTabFinancial
