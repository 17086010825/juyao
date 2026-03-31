/*
 * @Description: 业绩工资
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-04-10 09:25:43
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-18 18:14:56
 */
import type { Ref } from 'vue'
import type * as PerformanceType from '@/views/personnel/salary/performance/types'
import { ElMessage } from 'element-plus'
import * as api from '@/api/salary'
import * as columnApi from '@/api/tableColumns'
import useEnum from '@/hook/useEnum'
import useTableColumns from '@/hook/useTableColumns'

// 列表配置项
const TABLE_COLUMNS_TYPE = 'wage_performance_info'
const { columnList, initTableColumns } = useTableColumns()
const { initEnum, initJobEnum, enumMap } = useEnum()

const useList = (openDialog) => {
  const defaultSearchParams = () => {
    return {
      current: 1,
      size: 10,
      sort: null,
      shareUserId: null,
      shareUserIdList: [],
      dealCode: null,
      businessVoucherCode: null,
      periodPNumber: null,
      performanceState: null,
      dealType: null,
      projectType: null,
      paymentMethod: null,
      shareDeptId: null,
      shareDeptIdList: [],
      sharePostId: null,
      // 符合发放日期
      KKKKK: [],
      // 方法日期
      LLLLL: [],
      // 业务项目单创建时间
      MMMMM: [],
    } as PerformanceType.ListSearch
  }

  const listState = reactive({
    maxHeight: 0,
    total: 0,
    tableData: [],
    checkedList: [],
    search: defaultSearchParams(), //as PerformanceType.ListSearch,
    /** 符合发放条件详情 */
    grantList: [],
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
    await initJobEnum()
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
    selection: Array<PerformanceType.TableRow>,
    row: PerformanceType.TableRow,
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
  function handleSelectAll(selection: Array<PerformanceType.TableRow>) {
    listState.checkedList = selection
  }

  // 符合发放条件明细
  const handleShowCondition = async (row) => {
    const res: any = await api.getGrantCondition(row.id)
    listState.grantList = res.data?.detailList ?? []
  }

  /**
   * 工资互转
   * @return {*}
   */
  function handleConvert() {
    if (listState.checkedList?.length === 0) {
      return ElMessage.error('请先勾选要互转的业绩工资数据!')
    }

    // 存在非待结算状态的数据时，禁止互转
    if (listState.checkedList.some((v) => v.performanceState !== 4)) {
      return ElMessage.error('当前勾选的数据中存在非待结算状态业绩!')
    }
    openDialog('PerformanceConvertDialog')
  }

  /**
   * 允许发放
   */
  function handleGrant() {
    if (listState.checkedList?.length === 0) {
      return ElMessage.error('请先勾选要互转的业绩工资数据!')
    }

    // 存在非不予发放状态的数据时，禁止发放
    if (listState.checkedList.some((v) => v.performanceState !== 6)) {
      return ElMessage.error('当前勾选的数据中存在非不予发放状态业绩!')
    }
    openDialog('PerformanceGrantDialog')
  }

  /**
   * 不予发放
   */
  function handleReject() {
    if (listState.checkedList?.length === 0) {
      return ElMessage.error('请先勾选要不予发放的业绩工资数据!')
    }

    // 存在非待结算状态的数据时，禁止不予发放
    if (listState.checkedList.some((v) => v.performanceState !== 4)) {
      return ElMessage.error('当前勾选的数据中存在非待结算状态业绩!')
    }
    openDialog('PerformanceRejectDialog')
  }

  /**
   * 列表REQ
   */
  const getList = async () => {
    const res: any = await api.getPerformanceList(listState.search)
    listState.tableData = res?.data || []
    listState.total = res?.total || 0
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
    initEnums,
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
    handleConvert,
    handleGrant,
    handleReject,
    handleShowCondition,
  }
}

export default useList
