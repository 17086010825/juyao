/*
 * @Description: 工资结算
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-04-10 14:30:55
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-19 20:46:35
 */
import type { Ref } from 'vue'
import type * as SettlementType from '@/views/personnel/salary/settlement/types'
import { ElMessage, ElMessageBox } from 'element-plus'
import * as api from '@/api/salary'
import * as columnApi from '@/api/tableColumns'
import useEnum from '@/hook/useEnum'
import useTableColumns from '@/hook/useTableColumns'

const TABLE_COLUMNS_TYPE = 'wage_settle'
const { columnList, initTableColumns } = useTableColumns()
const { initEnum, enumMap, getEnumName } = useEnum()

const useList = (openDialog) => {
  const defaultSearchParams = () => {
    return {
      current: 1,
      size: 10,
      sort: null,
      shareUserId: null,
      shareUserIdList: [],
      settlePeriodNumbers: null,
      settleType: null,
      shareDeptId: null,
      shareDeptIdList: [],
      flagDimission: null,
      salaryState: null,
      settleTimes: [],
      giveDates: [],
    } as SettlementType.ListSearch
  }

  const listState = reactive({
    maxHeight: 0,
    total: 0,
    tableData: [],
    checkedList: [],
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
   * 勾选表格数据
   * @param {Array<CustomerType.TableRow>} selection
   * @param {CustomerType.TableRow} row
   */
  function handleSelect(
    selection: Array<SettlementType.TableRow>,
    row: SettlementType.TableRow,
  ) {
    // 当前勾选row若存在于rows中,则新增勾选，反之取消勾选
    if (selection.map((v) => v.id).includes(row.id)) {
      listState.checkedList.push(row)
    } else {
      const removeIndex = listState.checkedList.findIndex(
        (v) => v.id === row.id,
      )
      listState.checkedList.splice(removeIndex, 1)
    }
  }

  // 全部勾选
  function handleSelectAll(selection: Array<SettlementType.TableRow>) {
    listState.checkedList = selection
  }

  /**
   * 结算工资操作
   */
  function handleSettleSalary() {
    ElMessageBox.confirm(`确认将YF2022222,YD2022222批次进行结算工资吗?`, {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    })
      .then(async () => {
        requestSettleSalary()
      })
      .catch(() => {})
  }

  /**
   * 列表
   */
  const getList = async () => {
    const res: any = await api.getSettlementList(listState.search)
    listState.tableData = res?.data || []
    listState.total = res?.total || 0
  }

  /**
   * 结算工资
   */
  const requestSettleSalary = async () => {
    await api.saveSettleSalary()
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
    getEnumName,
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
    handleSelect,
    handleSortChange,
    handleSelectAll,
    handleSettleSalary,
  }
}

export default useList
