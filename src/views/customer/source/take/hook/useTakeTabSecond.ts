/*
 * @Description:带看记录-买二手 hook
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-29 08:19:30
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-21 14:21:30
 */
import type { Ref } from 'vue'
import type * as CustomerType from '@/views/customer/source/take/types'
import { ElMessage, ElMessageBox } from 'element-plus'
import useEnum from '@/hook/useEnum'
import useTableColumns from '@/hook/useTableColumns'
import * as api from '@/api/customer'
import * as columnApi from '@/api/tableColumns'

// 列表配置项
const TABLE_COLUMNS_TYPE = 'guest_take_look_second'
const { columnList, initTableColumns } = useTableColumns()
const { initEnum, enumMap } = useEnum()

const useTakeTabSecond = () => {
  const defaultSearchParams = () => {
    return {
      current: 1,
      size: 10,
      sort: null,
      // 需求id
      demandId: null,
      // 客源id
      guestId: null,
      // 客源模糊搜索
      guestInfo: null,
      // 小区名称
      villageName: null,
      // 带看经纪人
      createByList: [],
      createByLists: [],
      // 房主确认
      landlordConfirm: null,
      // 客户确认
      guestConfirm: null,
      // 房评
      isHaveComment: null,
      // 带看时间
      lookTime: null,
    }
  }

  const takeState = reactive({
    maxHeight: 0,
    total: 0,
    tableData: [],
    search: defaultSearchParams() as CustomerType.TakeTabSecondSearch,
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
    takeState.maxHeight = unref(height)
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
    takeState.search.current = current
    getList()
  }

  /**
   * 分页：切每页条数
   * @param {number} size
   */
  function handleSizeChange(size: number) {
    takeState.search.size = size
    getList()
  }

  /**
   * 搜索
   */
  function handleSearch() {
    takeState.search.current = 1
    getList()
  }

  /**
   * 重置查询条件
   */
  function handleReset() {
    takeState.search = defaultSearchParams()
  }

  /**
   * 列排序
   * @param {*} row
   */
  function handleSortChange(row) {
    const sortField = row.order ? (row.order === 'ascending' ? `+${row.prop}` : `-${row.prop}`) : null
    takeState.search.sort = sortField
    getList()
  }

  /**
   * 确认删除框
   * @param {CustomerType.TableRow} row
   */
  function handleDelete(row: CustomerType.TableRow) {
    ElMessageBox.confirm('确认删除该带看吗?', '删除', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    })
      .then(() => {
        requestDeleteTake(row.id, row.version)
      })
      .catch()
  }

  /**
   * 列表REQ
   */
  const getList = async () => {
    console.log('params::::', takeState.search)
    const res: any = await api.getTakeTabSecondList(takeState.search)
    takeState.tableData = res?.data || []
    takeState.total = res?.total || 0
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
   * 删除REQ
   * @param {string} id
   * @param {number} version
   */
  const requestDeleteTake = async (id: string, version: number) => {
    console.log('params:', `{id:${id}, version:${version}}`)
    await api.deleteTakeRecord(id, version)
    ElMessage.success('操作成功!')
    getList()
  }

  return {
    enumMap,
    getList,
    columnList,
    initEnums,
    initColumns,
    takeState,
    setMaxHeight,
    handleReset,
    handleDelete,
    handleSearch,
    handleSizeChange,
    handleCurrentChange,
    requestColumnsChange,
    handleSortChange,
  }
}

export default useTakeTabSecond
