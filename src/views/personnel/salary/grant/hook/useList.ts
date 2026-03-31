/*
 * @Description: 发放工资
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-04-10 20:11:31
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-18 21:38:57
 */
import type { Ref } from 'vue'
import type * as GrantType from '@/views/personnel/salary/grant/types'
import { ElMessage, ElMessageBox } from 'element-plus'
import * as api from '@/api/salary'
import * as columnApi from '@/api/tableColumns'
import useEnum from '@/hook/useEnum'
import useTableColumns from '@/hook/useTableColumns'

// 列表配置项
const TABLE_COLUMNS_TYPE = 'wage_grant'
const { columnList, initTableColumns } = useTableColumns()
const { initEnum, enumMap } = useEnum()

const useList = (openDialog) => {
  const defaultSearchParams = () => {
    return {
      current: 1,
      size: 10,
      sort: null,
      grantNumber: null,
      grantType: null,
      shareUserId: null,
      shareUserIdList: [],
      shareDeptId: null,
      shareDeptIdList: [],
      flagDimission: null,
      settleNumber: null,
      grantSearchDate: [],
    } as GrantType.ListSearch
  }

  const listState = reactive({
    maxHeight: 0,
    total: 0,
    tableData: [],
    search: defaultSearchParams(),
  })

  /**
   * 设置表格高度
   * @param {(number | Ref<number>)} height
   */
  function setMaxHeight(height: number | Ref<number>) {
    listState.maxHeight = unref(height)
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
    listState.search.current = current
    getList()
  }

  /**
   * 分页：切每页条数
   * @param {number} size
   */
  function handleSizeChange(size: number) {
    listState.search.size = size
    getList()
  }

  /**
   * 搜索
   */
  function handleSearch() {
    listState.search.current = 1
    getList()
  }

  /**
   * 重置查询条件
   */
  function handleReset() {
    listState.search = defaultSearchParams()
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
    listState.search.sort = sortField
    getList()
  }

  /**
   * 开始发放
   */
  const handleGrantSalary = async () => {
    const res: any = await api.getWageGrantBatchNo()
    ElMessageBox.confirm(
      `确认将<strong>${res.data}</strong>批次进行结算工资吗?`,
      {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
        dangerouslyUseHTMLString: true,
      },
    )
      .then(async () => {
        await api.saveGrantSalary()
        ElMessage.success('操作成功!')
        getList()
      })
      .catch(() => {})
  }

  /**
   * 生成凭证确认框
   */
  function handleCreateToken() {
    ElMessageBox.confirm(`确认生成凭证吗?`, {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    })
      .then(async () => {
        requestCreateToken()
      })
      .catch(() => {})
  }

  /**
   * 退回发放
   */
  const handleWithdrawGrant = () => {
    ElMessageBox.confirm(`确认退回发放吗?`, {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    })
      .then(async () => {
        await api.withdrawGrant()
        ElMessage.success('操作成功!')
        getList()
      })
      .catch(() => {})
  }

  /**
   * 列表REQ
   */
  const getList = async () => {
    const res: any = await api.getWageGrantList(listState.search)
    listState.tableData = res?.data || []
    listState.total = res?.total || 0
  }

  /**
   * 生成凭证
   */
  const requestCreateToken = async () => {
    await api.createGrantToken()
    ElMessage.success('操作成功!')
    getList()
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

  const init = async () => {
    await initEnums()
    await initColumns()
    getList()
  }

  return {
    init,
    enumMap,
    columnList,
    listState,
    initColumns,
    setMaxHeight,
    refresh: getList,
    requestColumnsChange,
    handleCurrentChange,
    handleSizeChange,
    handleSearch,
    handleReset,
    handleSortChange,
    handleGrantSalary,
    handleCreateToken,
    handleWithdrawGrant,
  }
}

export default useList
