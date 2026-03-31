/*
 * @Description: 淘宝Tab hook
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-12-07 11:26:37
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-09 16:23:27
 */
import type { Ref } from 'vue'
import type * as CustomerType from '@/views/customer/source/management/types'
import { ElMessage, ElMessageBox } from 'element-plus'
import * as api from '@/api/customer'
import * as columnApi from '@/api/tableColumns'
import useEnum from '@/hook/useEnum'
import useTableColumns from '@/hook/useTableColumns'

// 列表配置项
const TABLE_COLUMNS_TYPE = 'guest_info_tb_pond'
const { columnList, initTableColumns } = useTableColumns()
const { initEnum, enumMap } = useEnum()

const useTabTao = () => {
  const defaultSearchParams = () => {
    return {
      current: 1,
      size: 10,
      sort: null,
      // 需求类型
      demandType: [],
      // 维护人
      firstBrokerId: [],
      // 维护人ids
      firstBrokerIds: [],
      // 掉池原因
      inPondTaobaoType: null,
      // 进池时间
      inPondTime: [],
      // 客源信息
      guestInfo: null,
      // 淘宝池级别
      deptId: null,
      deptIds: [],
      // 公池或私池
      isPrivate: null,
    }
  }

  const tabTaoState = reactive({
    maxHeight: 0,
    total: 0,
    tableData: [],
    checkedIds: [],
    search: defaultSearchParams() as CustomerType.TabTaoSearch,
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

  // 初始化下拉配置项
  async function initEnums() {
    await initEnum()
  }

  /**
   * 分页：切页
   * @param {number} current
   */
  function handleCurrentChange(current: number) {
    tabTaoState.search.current = current
    getList()
  }

  /**
   * 分页：切每页条数
   * @param {number} size
   */
  function handleSizeChange(size: number) {
    tabTaoState.search.size = size
    getList()
  }

  /**
   * 搜索
   */
  function handleSearch() {
    tabTaoState.search.current = 1
    getList()
  }

  /**
   * 重置查询条件
   */
  function handleReset() {
    tabTaoState.search = defaultSearchParams()
  }

  /**
   * 列排序
   * @param {*} row
   */
  function handleSortChange(row) {
    const sortField = row.order ? (row.order === 'ascending' ? `+${row.prop}` : `-${row.prop}`) : null
    tabTaoState.search.sort = sortField
    getList()
  }

  // 合并行样式
  function addMergeRowClass(row) {
    let className = ''
    const mergeRows = ['demandLevel', 'demandDetails', 'createTimeString', 'followStageType']
    if (mergeRows.includes(row.fieldName)) {
      if (mergeRows[mergeRows.length - 1] !== row.fieldName) {
        className = 'merge-row'
      }
    }
    return className
  }

  /**
   * 勾选表格数据
   * @param {Array<CustomerType.TabTaoTableRow>} selection
   * @param {CustomerType.TabTaoTableRow} row
   */
  function handleSelect(selection: Array<CustomerType.TabTaoTableRow>, row: CustomerType.TabTaoTableRow) {
    // 当前勾选row若存在于rows中,则新增勾选，反之取消勾选
    if (selection.map((v) => v.guestId).includes(row.guestId)) {
      tabTaoState.checkedIds.push(row.guestId)
    } else {
      const removeIndex = tabTaoState.checkedIds.findIndex((v) => v.guestId === row.guestId)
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
        requestTaoBao(row.guestId, row.version)
      })
      .catch()
  }

  /**
   * 列表REQ
   */
  const getList = async () => {
    console.log('params::::>>>', tabTaoState.search)
    const res: any = await api.getCustomerTabTaoBao(tabTaoState.search)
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
  const requestTaoBao = async (id: string, version: number) => {
    console.log('params:', id, version)
    await api.customerSetTaoBao(id, version)
    ElMessage.success('操作成功!')
    getList()
  }

  /**
   * 批量淘宝
   */
  const requestBatchTaoBao = async () => {
    console.log('params:', { ids: tabTaoState.checkedIds })
    await api.customerBatchTaoBao({ ids: tabTaoState.checkedIds })
    ElMessage.success('操作成功!')
    getList()
  }

  return {
    enumMap,
    columnList,
    tabTaoState,
    initEnums,
    initColumns,
    setMaxHeight,
    getList,
    requestColumnsChange,
    handleCurrentChange,
    handleSizeChange,
    handleSearch,
    handleReset,
    addMergeRowClass,
    handleSelect,
    handleTaoBaoConfirm,
    requestBatchTaoBao,
    handleSortChange,
  }
}

export default useTabTao
