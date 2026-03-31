/*
 * @Description: 装修Tab hook
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-12-07 07:53:38
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2022-12-20 17:46:09
 */
import type { Ref } from 'vue'
import type * as CustomerType from '@/views/customer/source/management/types'
import { ElMessage } from 'element-plus'
import * as api from '@/api/customer'
import * as columnApi from '@/api/tableColumns'
import useEnum from '@/hook/useEnum'
import useTableColumns from '@/hook/useTableColumns'

// 列表配置项
const TABLE_COLUMNS_TYPE = 'guest_info_decorate'
const { columnList, initTableColumns } = useTableColumns()
const { initEnum, enumMap } = useEnum()

const useTabFitment = () => {
  const defaultSearchParams = () => {
    return {
      current: 1,
      size: 10,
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
      // 预算
      decoratePriceCode: null,
      decoratePriceMix: null,
      YS: null,
      // 建筑面积
      areaCode: null,
      areaMix: null,
      JZMJ: null,
      // 委托时间
      createTimeList: [] as string[],
    }
  }

  const tabFitmentState = reactive({
    maxHeight: 0,
    total: 0,
    tableData: [],
    checkedList: [],
    search: defaultSearchParams() as CustomerType.TabFitmentSearch,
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

  // 初始化下拉配置项
  async function initEnums() {
    await initEnum()
  }

  /**
   * 分页：切页
   * @param {number} current
   */
  function handleCurrentChange(current: number) {
    tabFitmentState.search.current = current
    getList()
  }

  /**
   * 分页：切每页条数
   * @param {number} size
   */
  function handleSizeChange(size: number) {
    tabFitmentState.search.size = size
    getList()
  }

  /**
   * 搜索
   */
  function handleSearch() {
    tabFitmentState.search.current = 1
    getList()
  }

  /**
   * 重置查询条件
   */
  function handleReset() {
    tabFitmentState.search = defaultSearchParams()
  }

  /**
   * 处理
   *
   * @param {*} row
   * @param {*} type
   */
  function handleIntervalChange(row, type) {
    switch (type) {
      // 预算
      case 'YS':
        tabFitmentState.search.decoratePriceCode = row.code
        tabFitmentState.search.decoratePriceMix = { min: row.min, max: row.max }
        tabFitmentState.search.YS = row.code ? row.codeName : row.mixName
        break
      // 建筑面积
      case 'JZMJ':
        tabFitmentState.search.areaCode = row.code
        tabFitmentState.search.areaMix = { min: row.min, max: row.max }
        tabFitmentState.search.JZMJ = row.code ? row.codeName : row.mixName
        break
    }
  }

  // 合并行样式
  function addMergeRowClass(row) {
    let className = ''
    const mergeRows = ['demandLevel', 'demandLabel', 'entrustTime', 'maintainDays', 'guestInfoDetail']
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
  function handleSelect(selection: Array<CustomerType.TableRow>, row: CustomerType.TableRow) {
    // 当前勾选row若存在于rows中,则新增勾选，反之取消勾选
    if (selection.map((v) => v.id).includes(row.id)) {
      tabFitmentState.checkedList.push(row.id)
    } else {
      const removeIndex = tabFitmentState.checkedList.findIndex((v) => v.id === row.id)
      tabFitmentState.checkedList.splice(removeIndex, 1)
    }
  }

  /**
   * 列表REQ
   */
  const getList = async () => {
    console.log('params::::>>>', tabFitmentState.search)
    const res: any = await api.getCustomerTabFitment(tabFitmentState.search)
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
    enumMap,
    columnList,
    tabFitmentState,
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
  }
}

export default useTabFitment
