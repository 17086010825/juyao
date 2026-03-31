/*
 * @Description:合作客-我发起的 hook
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-12-04 14:26:42
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-10 09:43:17
 */
import type { Ref } from 'vue'
import type { TabsPaneContext } from 'element-plus'
import type * as CustomerType from '@/views/customer/cooperate/types'
import { ElMessage, ElMessageBox } from 'element-plus'
import useEnum from '@/hook/useEnum'
import useTableColumns from '@/hook/useTableColumns'
import * as api from '@/api/customer'
import * as columnApi from '@/api/tableColumns'

// 列表配置项
const TABLE_COLUMNS_TYPE = 'guest_together_publisher'
const { columnList, initTableColumns } = useTableColumns()
const { initEnum, enumMap } = useEnum()

const useTabInitiated = () => {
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
      // 状态
      status: [],
      // 发起时间
      publisherTime: [],
    }
  }

  const initiatedState = reactive({
    maxHeight: 0,
    total: 0,
    search: defaultSearchParams() as CustomerType.TabInitiatedSearch,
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
    initiatedState.maxHeight = unref(height)
  }

  /**
   * 分页：切页
   * @param {number} current
   */
  function handleCurrentChange(current: number) {
    initiatedState.search.current = current
    getList()
  }

  /**
   * 分页：切每页条数
   * @param {number} size
   */
  function handleSizeChange(size: number) {
    initiatedState.search.size = size
    getList()
  }

  /**
   * 搜索
   */
  function handleSearch() {
    initiatedState.search.current = 1
    getList()
  }

  /**
   * 重置查询条件
   */
  function handleReset() {
    initiatedState.search = defaultSearchParams()
  }

  /**
   * 列排序
   * @param {*} row
   */
  function handleSortChange(row) {
    const sortField = row.order ? (row.order === 'ascending' ? `+${row.prop}` : `-${row.prop}`) : null
    initiatedState.search.sort = sortField
    getList()
  }

  /**
   * 重新发起合作
   * @param {CustomerType.TableRow} row
   */
  function handleRestartPartner(row: CustomerType.TableRow) {
    ElMessageBox.confirm('是否确认重新发起合作?', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    })
      .then(() => {
        requestRestartCooperate(row.id)
      })
      .catch(() => ({}))
  }

  /**
   *取消合作
   * @param {CustomerType.TableRow} row
   */
  function handleCancelCooperate(row: CustomerType.TableRow) {
    ElMessageBox.confirm('确认取消合作吗?', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    })
      .then(() => {
        requestCancelCooperate(row.id, row.version)
      })
      .catch(() => ({}))
  }

  // 列表
  const getList = async () => {
    const res: any = await api.getInitiatedCooperateList(initiatedState.search)
    initiatedState.tableData = res?.data ?? []
    initiatedState.total = res?.total ?? []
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
   * 取消合作客REQ
   * @param {string} id
   * @param {number} version
   */
  const requestCancelCooperate = async (id: string, version: number) => {
    await api.cancelCooperateWithInitiated(id, version)
    ElMessage.success('操作成功!')
    getList()
  }

  /**
   * 重新发起合作Req
   * @param {string} id
   */
  const requestRestartCooperate = async (id: string) => {
    await api.restartCooperateWithInitiated(id)
    ElMessage.success('操作成功!')
    getList()
  }

  return {
    initiatedState,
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
    handleCancelCooperate,
    handleRestartPartner,
    handleSortChange,
  }
}

export default useTabInitiated
