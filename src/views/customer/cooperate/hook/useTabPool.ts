/*
 * @Description: 合作池 hook
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-12-04 13:08:48
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-10 09:34:14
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
const TABLE_COLUMNS_TYPE = 'guest_together_pool_receiver'
const { columnList, initTableColumns } = useTableColumns()
const { initEnum, enumMap } = useEnum()

const useTabPool = () => {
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

  const poolState = reactive({
    maxHeight: 0,
    total: 0,
    search: defaultSearchParams() as CustomerType.TabPoolSearch,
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
    poolState.maxHeight = unref(height)
  }

  /**
   * 分页：切页
   * @param {number} current
   */
  function handleCurrentChange(current: number) {
    poolState.search.current = current
    getList()
  }

  /**
   * 分页：切每页条数
   * @param {number} size
   */
  function handleSizeChange(size: number) {
    poolState.search.size = size
    getList()
  }

  /**
   * 搜索
   */
  function handleSearch() {
    poolState.search.current = 1
    getList()
  }

  /**
   * 重置查询条件
   */
  function handleReset() {
    poolState.search = defaultSearchParams()
  }

  /**
   * 列排序
   * @param {*} row
   */
  function handleSortChange(row) {
    const sortField = row.order ? (row.order === 'ascending' ? `+${row.prop}` : `-${row.prop}`) : null
    poolState.search.sort = sortField
    getList()
  }

  /**
   * 接受合作
   * @param {CustomerType.TableRow} row
   */
  function handleAccept(row: CustomerType.TableRow) {
    ElMessageBox.confirm('一旦接受合作，关系永久有效，对该客源成交的所有需求都会给发起人分成', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    })
      .then(() => {
        requestAcceptCooperation(row.id, row.version)
      })
      .catch(() => ({}))
  }

  /**
   * 拒绝合作
   * @param {CustomerType.TableRow} row
   */
  function handleRefuse(row: CustomerType.TableRow) {
    ElMessageBox.confirm('您真的拒绝合作吗?', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    })
      .then(() => {
        requestRefuseCooperation(row.id, row.version)
      })
      .catch(() => ({}))
  }

  // 合作池列表
  const getList = async () => {
    const res: any = await api.getCooperatePoolList(poolState.search)
    poolState.tableData = res?.data ?? []
    poolState.total = res?.total ?? 0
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
   * 接受合作Req
   * @param {string} id
   * @param {number} version
   */
  const requestAcceptCooperation = async (id: string, version: number) => {
    await api.acceptCooperation(id, version)
    ElMessage.success('操作成功!')
    getList()
  }

  /**
   *拒绝合作
   * @param {string} id
   * @param {number} version
   */
  const requestRefuseCooperation = async (id: string, version: number) => {
    await api.refuseCooperation(id, version)
    ElMessage.success('操作成功!')
    getList()
  }

  return {
    poolState,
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
    handleAccept,
    handleRefuse,
    requestColumnsChange,
    handleSortChange,
  }
}

export default useTabPool
