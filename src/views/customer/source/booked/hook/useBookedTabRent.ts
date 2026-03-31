/*
 * @Description: 带看记录-租房tab hook
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-30 17:30:28
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-16 13:09:44
 */
import type { Ref } from 'vue'
import type * as CustomerType from '@/views/customer/source/booked/types'
import { ElMessage, ElMessageBox } from 'element-plus'
import useEnum from '@/hook/useEnum'
import useTableColumns from '@/hook/useTableColumns'
import * as api from '@/api/customer'
import * as columnApi from '@/api/tableColumns'

// 列表配置项
const TABLE_COLUMNS_TYPE = 'guest_reservation_look_lease'
const { columnList, initTableColumns } = useTableColumns()
const { initEnum, enumMap } = useEnum()

const useBookedTabRent = () => {
  const defaultSearchParams = () => {
    return {
      // 需求id
      demandId: null,
      current: 1,
      size: 10,
      // 客户名称&电话
      guestInfo: null,
      // 小区名称
      villageName: null,
      // 约看经纪人
      createByList: [],
      createByLists: [],
      // 状态
      status: null,
      // 约看时间
      reservationTime: [],
    }
  }

  const bookedState = reactive({
    maxHeight: 0,
    total: 0,
    tableData: [],
    search: defaultSearchParams() as CustomerType.BookedTabRentSearch,
    checkedList: [],
  })

  // 初始化下拉配置项
  async function initEnums() {
    await initEnum()
  }

  /**
   * 设置表格高度
   * @param {(number | Ref<number>)} height
   */
  function setMaxHeight(height: number | Ref<number>) {
    bookedState.maxHeight = unref(height)
  }

  /**
   * 初始化列表配置项
   */
  function initColumns() {
    initTableColumns(TABLE_COLUMNS_TYPE)
  }

  /**
   * 分页：切页
   * @param {number} current
   */
  function handleCurrentChange(current: number) {
    bookedState.search.current = current
    getList()
  }

  /**
   * 分页：切每页条数
   * @param {number} size
   */
  function handleSizeChange(size: number) {
    bookedState.search.size = size
    getList()
  }

  /**
   * 搜索
   */
  function handleSearch() {
    bookedState.search.current = 1
    getList()
  }

  /**
   * 重置查询条件
   */
  function handleReset() {
    bookedState.search = defaultSearchParams()
  }

  /**
   * 勾选表格数据
   * @param {Array<CustomerType.TableRow>} selection
   * @param {CustomerType.TableRow} row
   */
  function handleSelect(selection: Array<CustomerType.TableRow>, row: CustomerType.TableRow) {
    // 当前勾选row若存在于rows中,则新增勾选，反之取消勾选
    if (selection.map((v) => v.id).includes(row.id)) {
      bookedState.checkedList.push(row.id)
    } else {
      const removeIndex = bookedState.checkedList.findIndex((v) => v.id === row.id)
      bookedState.checkedList.splice(removeIndex, 1)
    }
  }

  /**
   * 取消约看确认框
   * @param {CustomerType.TableRow} row
   */
  function handleCancelBooked(row: CustomerType.TableRow) {
    ElMessageBox.confirm('是否确认取消约看?', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    })
      .then(() => {
        requestCancelBooked(row.id, row.version)
      })
      .catch(() => ({}))
  }

  /**
   * 删除约看确认框
   * @param {CustomerType.TableRow} row
   */
  function handleDeleteBooked(row: CustomerType.TableRow) {
    ElMessageBox.confirm('是否确认删除?', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    })
      .then(() => {
        requestDeleteBooked(row.id, row.version)
      })
      .catch(() => ({}))
  }

  /**
   * 列表REQ
   */
  const getList = async () => {
    const res: any = await api.getBookedTabRentList(bookedState.search)
    bookedState.tableData = res?.data || []
    bookedState.total = res?.total || 0
  }

  /**
   * 更新列表配置项
   * @param {TableColumnsType[]} columnsList
   */
  const requestColumnsChange = async (columnsList: TableColumnsType[]) => {
    await columnApi.updateMenuColumns(TABLE_COLUMNS_TYPE, columnsList)
    ElMessage.success('操作成功!')
    initColumns()
    getList()
  }

  /**
   * 批量删除租房约看记录Req
   */
  const requestBatchDelete = async () => {
    if (bookedState.checkedList?.length === 0) {
      return ElMessage.error('请勾选要删除的约看记录!')
    }
    await api.deleteBatchBookedRecord({ ids: bookedState.checkedList })
    ElMessage.success('操作成功!')
    getList()
  }

  /**
   * 取消约看
   * @param {string} id
   * @param {number} version
   */
  const requestCancelBooked = async (id: string, version: number) => {
    await api.cancelCustomerBooked(id, version)
    ElMessage.success('操作成功!')
    getList()
  }

  /**
   * 删除约看Req
   * @param {string} id
   * @param {number} version
   */
  const requestDeleteBooked = async (id: string, version: number) => {
    await api.deleteBookedRecord(id, version)
    ElMessage.success('操作成功!')
    getList()
  }

  return {
    enumMap,
    getList,
    initEnums,
    initColumns,
    columnList,
    bookedState,
    setMaxHeight,
    handleReset,
    handleSearch,
    handleSelect,
    handleCancelBooked,
    handleSizeChange,
    handleCurrentChange,
    requestColumnsChange,
    requestBatchDelete,
    handleDeleteBooked,
  }
}

export default useBookedTabRent
