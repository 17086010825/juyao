import { router } from '@/router'
/*
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-29 10:44:00
 * @LastEditors: sunye 1296890136@qq.com
 * @LastEditTime: 2022-12-02 15:40:00
 * @FilePath: \juyao-platform\src\views\rent\expense\store\index.ts
 * @Description:
 */

import { defineStore } from 'pinia'
import { ElMessage } from 'element-plus'
import moment from 'moment'
import * as api from '@/api/shopRent'
import { useRouter } from 'vue-router'
import useTableColumns from '@/hook/useTableColumns'
import useEnum from '@/hook/useEnum'
import useJump from '@/hook/useJump'
import * as columnApi from '@/api/tableColumns'

export const useExpenseStore = defineStore('expense', () => {
  const router = useRouter()
  const { initEnum, enumMap } = useEnum()
  const { columnList, initTableColumns } = useTableColumns()
  const { jumpQuery } = useJump()
  const TABLE_COLUMNS_TYPE = 'store_expenses_amortization'
  const val = () => {
    return {
      current: 1,
      userIds: [],
      documentNo: '',
      houseAddress: '',
      documentDate: [],
      type: -1,
      typeInter: 0,
      depId: '',
      size: 20,
    }
  }
  const exState = reactive({
    moment,
    maxHeight: 0,
    tableData: [],
    loading: false,
    showButton: true,
    size: 20,
    listQuery: val(),
    total: 0,
    clearFlag: false,
    assressDialog: false,
    id: '',
  })

  // 初始化数据
  const getList = async () => {
    exState.loading = true
    const typeInter = exState.listQuery.typeInter
    exState.listQuery.type = typeInter === 0 ? null : typeInter
    const res = await api.storeExpensesAmortizationPage(exState.listQuery)
    exState.tableData = res.data
    exState.total = res.total
    exState.loading = false
  }
  // 获取column
  const getInitColumn = () => {
    initTableColumns(TABLE_COLUMNS_TYPE)
  }
  /**
   * 更新列表配置项
   * @param {TableColumnsType[]} columnsList
   */
  const requestColumnsChange = async (columnsList: TableColumnsType[]) => {
    await columnApi.updateMenuColumns(TABLE_COLUMNS_TYPE, columnsList)
    ElMessage.success('操作成功!')
    initTableColumns(TABLE_COLUMNS_TYPE)
    getList()
  }
  // 切换摊销状态
  const onStatusChange = (type) => {
    exState.listQuery.type = type
    getList()
  }
  // 查询
  const onSearch = () => {
    exState.listQuery.current = 1
    getList()
  }
  // 重置筛选条件
  const onReset = () => {
    exState.listQuery = val()
    exState.clearFlag = true
    nextTick(() => {
      exState.clearFlag = false
    })
    getList()
  }
  // 详情
  const toDetails = (row) => {
    // views/rent/expense/detail.vue
    jumpQuery('expenseDetail', {
      id: row.groupingId,
      code: row.documentNo,
      contractCode: row.contractCode,
      abstracts: row.abstracts,
      costVoucherDetailId: row.costVoucherDetailId,
    })
  }
  // 修改地址
  const onUpdateAddress = (details) => {
    exState.assressDialog = true
    exState.id = details.id
  }
  // 分页
  const handleCurrentChange = (e) => {
    exState.listQuery.current = e
    getList()
  }
  const sizeChange = (size) => {
    exState.listQuery.current = size
    getList()
  }
  watch(
    () => exState.listQuery.userIds,
    (nVal) => {
      if (nVal) {
        const len = nVal.length
        exState.listQuery.depId = nVal[len - 1]
      }
    }
  )

  return {
    exState,
    handleCurrentChange,
    onSearch,
    onReset,
    toDetails,
    onUpdateAddress,
    getList,
    columnList,
    getInitColumn,
    requestColumnsChange,
    sizeChange,
    initEnum,
    enumMap,
    onStatusChange,
  }
})
