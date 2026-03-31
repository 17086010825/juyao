/*
 * @Description: 新房业务记录store
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-16 08:31:14
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-31 14:03:15
 */
import type { Ref } from 'vue'
import type * as CustomerType from '@/views/customer/source/newHouse/types'
import { defineStore } from 'pinia'
import { ElMessage, ElMessageBox } from 'element-plus'
import useEnum from '@/hook/useEnum'
import useTableColumns from '@/hook/useTableColumns'
import * as api from '@/api/customer'
import * as columnApi from '@/api/tableColumns'
import { useReportDialogStore } from '@/views/customer/source/management/store/newDetail/useReportDialogStore'

// 列表配置项
const TABLE_COLUMNS_TYPE = 'guest_house_task'
const { columnList, initTableColumns } = useTableColumns()
const { initEnum, enumMap, getEnumName } = useEnum()
// 审核状态
const auditStatusMap = {
  1: 'report',
  2: 'report',
  3: 'report',
  4: 'report',
  5: 'report',
  6: 'report',
  7: 'report',
  8: 'visit',
  9: 'visit',
  10: 'visit',
  11: 'visit',
  12: 'visit',
  13: 'visit',
  14: 'visit',
  15: 'subscribe',
  16: 'subscribe',
  17: 'subscribe',
  18: 'subscribe',
  19: 'subscribe',
  20: 'deal',
}

export const useHistoryStore = defineStore(
  'customerNewHouseHistoryStore',
  () => {
    const defaultSearchParams = () => {
      return {
        current: 1,
        size: 10,
        sort: null,
        // 需求id
        demandId: null,
        // 楼盘
        houseName: null,
        // 客源
        guestInfo: null,
        // 看房人
        watcherInfo: null,
        // 经纪人
        reportBrokerId: [],
        reportBrokerIds: [],
        // 状态
        auditStatus: [],
        // 时间
        workStatus: null,
        workTime: [],
      }
    }
    const historyState = reactive({
      maxHeight: 0,
      total: 0,
      tableData: [],
      search: defaultSearchParams() as CustomerType.HistorySearch,
    })
    console.log(
      '🚀 ~ file: useHistoryStore.ts:77 ~ historyState:',
      historyState,
    )

    /**
     * 设置表格高度
     * @param {(number | Ref<number>)} height
     */
    function setMaxHeight(height: number | Ref<number>) {
      historyState.maxHeight = unref(height)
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
      historyState.search.current = current
      getList()
    }

    /**
     * 分页：切每页条数
     * @param {number} size
     */
    function handleSizeChange(size: number) {
      historyState.search.size = size
      getList()
    }

    /**
     * 搜索
     */
    function handleSearch() {
      historyState.search.current = 1
      getList()
    }

    /**
     * 重置查询条件
     */
    function handleReset() {
      historyState.search = defaultSearchParams()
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
      historyState.search.sort = sortField
      getList()
    }

    /**
     * 撤回确认框
     * @param {string} id
     */
    function handleRevoke(row: CustomerType.TableRow) {
      ElMessageBox.confirm('是否确认撤回?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(() => {
          const type = auditStatusMap[row.auditStatus]
          const requestMap = {
            report: requestRevokeReportRecord,
            visit: requestRevokeVisitRecord,
            subscribe: requestRevokeSubscribeRecord,
          }
          requestMap[type](row.id, row.version)
        })
        .catch(() => ({}))
    }

    /**
     * 删除确认框
     * @param {CustomerType.TableRow} row
     */
    function handleDelete(row: CustomerType.TableRow) {
      ElMessageBox.confirm('是否确认删除?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(() => {
          requestDeleteNewHouseRecord(row.id, row.version)
        })
        .catch()
    }

    /**
     * 放弃到访
     * @param {CustomerType.TableRow} row
     */
    function handleWaive(row: CustomerType.TableRow) {
      ElMessageBox.confirm('是否确认放弃到访?', '提示', {
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type: 'warning',
      })
        .then(() => {
          requestWaiveNewHouseRecord(row.id, row.version)
        })
        .catch()
    }

    /**
     * 列表REQ
     */
    const getList = async () => {
      const res: any = await api.getNewHouseHistoryList(historyState.search)
      historyState.tableData = res?.data || []
      historyState.total = res?.total || 0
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
     * 报备撤回REQ
     * @param {*} params
     */
    const requestRevokeReportRecord = async (id: string, version: number) => {
      await api.revokeReportRecord(id, version)
      ElMessage.success('操作成功!')
      getList()
    }

    /**
     * 到访撤回REQ
     * @param {*} params
     */
    const requestRevokeVisitRecord = async (id: string, version: number) => {
      await api.revokeVisitRecord(id, version)
      ElMessage.success('操作成功!')
      getList()
    }

    /**
     * 认购撤回REQ
     * @param {*} params
     */
    const requestRevokeSubscribeRecord = async (
      id: string,
      version: number,
    ) => {
      await api.revokeSubscribeRecord(id, version)
      ElMessage.success('操作成功!')
      getList()
    }

    /**
     * 删除REQ
     * @param {string} id
     * @param {number} version
     */
    const requestDeleteNewHouseRecord = async (id: string, version: number) => {
      console.log('params:', { id, version })
      await api.deleteNewHouseRecord(id, version)
      ElMessage.success('操作成功!')
      getList()
    }

    /**
     * 放弃到访REQ
     * @param {string} id
     * @param {number} version
     */
    const requestWaiveNewHouseRecord = async (id: string, version: number) => {
      console.log('params:', { id, version })
      await api.waiveNewHouseRecord(id, version)
      ElMessage.success('操作成功!')
      getList()
    }

    return {
      enumMap,
      getEnumName,
      columnList,
      historyState,
      initEnums,
      initColumns,
      setMaxHeight,
      handleCurrentChange,
      handleSizeChange,
      handleSearch,
      handleReset,
      handleRevoke,
      handleDelete,
      handleWaive,
      getList,
      requestColumnsChange,
      handleSortChange,
    }
  },
)
