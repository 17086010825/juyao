/*
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-26 14:18:41
 * @LastEditors: sunye 1296890136@qq.com
 * @LastEditTime: 2022-12-05 13:03:01
 * @FilePath: \juyao-platform\src\views\rent\Receipt\store\index.ts
 * @Description: 收款单
 */
import { defineStore } from 'pinia'
import { ElMessage, ElMessageBox } from 'element-plus'
import moment from 'moment'
import useEnum from '@/hook/useEnum'
import * as api from '@/api/shopRent'
import * as columnApi from '@/api/tableColumns'
import useTableColumns from '@/hook/useTableColumns'
import useJump from '@/hook/useJump'
import type { Ref } from 'vue'

export const useReceiptStore = defineStore('receipt', () => {
  const { initEnum, enumMap } = useEnum()
  const { columnList, initTableColumns } = useTableColumns()
  const { jumpQuery } = useJump()
  const TABLE_COLUMNS_TYPE = 'store_collection'
  const stateClear = () => {
    return {
      drawee: '',
      contractCode: '',
      userIds: [],
      deptFlag: '',
      firstParty: '',
      documentNo: '',
      entryDates: [],
      paymentDates: [],
      examineDates: [],
      current: 1,
      toExamine: null,
      toExamineInter: 5,
      depParentId: '',
      depId: '',
    }
  }
  const receiptState = reactive({
    moment,
    tableData: [],
    loading: false,
    showButton: true,
    maxHeight: null,
    deptFlag: false,
    currentCheckStatus: -1,
    listQuery: stateClear(),
    size: 20,
    total: 0,
  })

  // 获取数据
  const getList = () => {
    receiptState.loading = true
    const toExamineInter = receiptState.listQuery.toExamineInter
    receiptState.listQuery.toExamine = toExamineInter === 5 ? null : toExamineInter
    api
      .storeLeaseCollection({
        ...receiptState.listQuery,
        size: receiptState.size,
      })
      .then((res) => {
        if (res.code === 200) {
          receiptState.tableData = res.data
          receiptState.total = res.total
        }
      })
      .finally(() => {
        receiptState.loading = false
      })
  }

  /**
   * 初始化列表配置项
   */
  function initColumns() {
    initTableColumns(TABLE_COLUMNS_TYPE)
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

  // 搜索
  const search = () => {
    receiptState.listQuery.current = 1
    console.log('查询', receiptState.listQuery)
    getList()
  }

  // 审核
  const checkHandler = (id, type, message = '') => {
    ElMessageBox.confirm(`确定${message}？`, {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    }).then((res) => {
      api.paymentUpdateToExamine(id, type).then((res) => {
        if (res.code === 200) {
          getList()
          ElMessage.success(` ${message}成功`)
        }
      })
    })
  }

  // 重置搜索条件
  const resetFun = () => {
    receiptState.deptFlag = true
    nextTick(() => {
      receiptState.deptFlag = false
    })
    receiptState.listQuery = stateClear()
    getList()
  }
  const toDetail = (row) => {
    console.log('跳转详情')
    jumpQuery('receiptDetail', { id: row.id, code: row.contractCode, storeId: row.storeId })
  }

  // 分页
  const handleCurrentChange = (current: number) => {
    receiptState.listQuery.current = current
    getList()
  }
  const sizeChange = (size: number) => {
    receiptState.size = size
    getList()
  }
  watch(
    () => receiptState.listQuery.userIds,
    (newV) => {
      if (newV && newV.length > 0) {
        const len = newV.length
        receiptState.listQuery.depParentId = newV[len - 2]
        receiptState.listQuery.depId = newV[len - 1]
      }
    },
    { deep: true }
  )

  return {
    receiptState,
    search,
    resetFun,
    getList,
    handleCurrentChange,
    toDetail,
    checkHandler,
    initEnum,
    sizeChange,
    enumMap,
    requestColumnsChange,
    columnList,
    initColumns,
  }
})
