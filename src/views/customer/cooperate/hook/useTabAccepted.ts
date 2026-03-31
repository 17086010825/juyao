/*
 * @Description:合作客-我接受的 hook
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-12-05 08:51:39
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-10 09:46:27
 */
import type { Ref } from 'vue'
import type * as CustomerType from '@/views/customer/cooperate/types'
import { ElMessage, ElMessageBox } from 'element-plus'
import useEnum from '@/hook/useEnum'
import useTableColumns from '@/hook/useTableColumns'
import * as api from '@/api/customer'
import * as columnApi from '@/api/tableColumns'

// 列表配置项
const TABLE_COLUMNS_TYPE = 'guest_together_receiver'
const { columnList, initTableColumns } = useTableColumns()
const { initEnum, enumMap } = useEnum()

const useTabAccepted = () => {
  const defaultSearchParams = () => {
    return {
      current: 1,
      size: 10,
      sort: null,
      // 客源
      guestInfo: null,
      // 客户意愿
      demandLevel: [],
      // 需求类型
      demandType: [],
      // 发起人id
      publisherBrokerId: [],
      publisherBrokerIds: [],
      // 维护情况
      maintenance: null,
      // 接受时间
      receiverTime: [],
    }
  }

  const acceptedState = reactive({
    maxHeight: 0,
    total: 0,
    search: defaultSearchParams() as CustomerType.TabAcceptedSearch,
    tableData: [],
  })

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
   * 设置表格高度
   * @param {(number | Ref<number>)} height
   */
  function setMaxHeight(height: number | Ref<number>) {
    acceptedState.maxHeight = unref(height)
  }

  /**
   * 分页：切页
   * @param {number} current
   */
  function handleCurrentChange(current: number) {
    acceptedState.search.current = current
    getList()
  }

  /**
   * 分页：切每页条数
   * @param {number} size
   */
  function handleSizeChange(size: number) {
    acceptedState.search.size = size
    getList()
  }

  /**
   * 搜索
   */
  function handleSearch() {
    acceptedState.search.current = 1
    getList()
  }

  /**
   * 重置查询条件
   */
  function handleReset() {
    acceptedState.search = defaultSearchParams()
  }

  /**
   * 列排序
   * @param {*} row
   */
  function handleSortChange(row) {
    const sortField = row.order ? (row.order === 'ascending' ? `+${row.prop}` : `-${row.prop}`) : null
    acceptedState.search.sort = sortField
    getList()
  }

  // 列表
  const getList = async () => {
    const res: any = await api.getAcceptedCooperateList(acceptedState.search)
    acceptedState.tableData = res?.data ?? []
    acceptedState.total = res?.total ?? 0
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
    acceptedState,
    enumMap,
    initEnums,
    initColumns,
    columnList,
    setMaxHeight,
    getList,
    handleCurrentChange,
    handleSizeChange,
    handleSearch,
    handleReset,
    requestColumnsChange,
    handleSortChange,
  }
}

export default useTabAccepted
