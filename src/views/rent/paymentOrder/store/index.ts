/*
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-22 08:23:37
 * @LastEditors: sunye 1296890136@qq.com
 * @LastEditTime: 2022-11-28 09:43:24
 * @FilePath: \juyao-platform\src\views\rent\PaymentOrder\store\index.ts
 * @Description: 付款单
 */
import { defineStore } from 'pinia'
import { ElMessage, ElMessageBox } from 'element-plus'
import moment from 'moment'
import * as api from '@/api/shopRent'
import * as columnApi from '@/api/tableColumns'
import useEnum from '@/hook/useEnum'
import useTableColumns from '@/hook/useTableColumns'
import useJump from '@/hook/useJump'

import type { Ref } from 'vue'

export const paymentStore = defineStore('payment', () => {
  const { columnList, initTableColumns } = useTableColumns()
  const { initEnum, enumMap } = useEnum()
  const { jumpQuery } = useJump()
  const TABLE_COLUMNS_TYPE = 'store_leasing_pay'
  const stateClear = () => {
    return {
      contractCode: '',
      deptFlag: '',
      firstParty: '',
      documentNo: '',
      entryDates: [],
      paymentDates: [],
      examineDates: [],
      current: 1,
      size: 20,
      payment: null,
      toExamine: null,
      toExamineInter: 5,
      userIds: [],
      depParentId: '',
      depId: '',
    }
  }
  const payState = reactive({
    listQuery: stateClear(),
    moment,
    permButtons: [],
    tableData: [],
    loading: false,
    showButton: true,
    maxHeight: null,
    deptFlag: false,
    dateFlag: false,
    currentCheckStatus: 5,
    total: 0,
  })

  // 获取数据
  const getList = () => {
    payState.loading = true
    const toExamineInter = payState.listQuery.toExamineInter
    payState.listQuery.toExamine = toExamineInter === 5 ? null : toExamineInter
    api
      .storeLeaseCollectionAndPaymentList(payState.listQuery)
      .then((res) => {
        if (res.code === 200) {
          payState.tableData = res.data
          payState.total = res.total
        }
      })
      .finally(() => {
        payState.loading = false
      })
  }
  /**
   * 初始化列表配置项
   */
  function initColumns() {
    initTableColumns(TABLE_COLUMNS_TYPE)
  }

  // 审核状态切换
  const checkStatusChange = (status) => {
    payState.listQuery.payment = null
    payState.listQuery.toExamine = status
    payState.currentCheckStatus = status
    getList()
  }

  // 搜索
  const search = () => {
    payState.listQuery.current = 1
    getList()
  }

  // 重置搜索条件
  const resetFun = () => {
    payState.listQuery = stateClear()
    payState.dateFlag = true
    payState.deptFlag = true
    nextTick(() => {
      payState.dateFlag = false
      payState.deptFlag = false
    })
    getList()
  }

  // 跳转详情页
  const toDetail = (row) => {
    //views/rent/paymentOrder/detail/BillsConfig.vue
    jumpQuery('paymentOrderDetail', { id: row.id })
  }

  // 审核
  const checkHandler = (id, type, message = '') => {
    ElMessageBox.confirm(`确定${message}？`, {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    })
      .then((res) => {
        api.paymentUpdateToExamine(id, type).then((res) => {
          getList()
          ElMessage.success(`${message}成功`)
        })
      })
      .catch()
  }

  // 分页
  const handleCurrentChange = (current: number) => {
    payState.listQuery.current = current
    getList()
  }
  const sizeChange = (size: number) => {
    payState.listQuery.size = size
    getList()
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

  watch(
    () => payState.listQuery.userIds,
    (newV) => {
      if (newV && newV.length > 0) {
        const len = newV.length
        payState.listQuery.depParentId = newV[len - 2]
        payState.listQuery.depId = newV[len - 1]
      }
    },
    { deep: true }
  )

  return {
    payState,
    search,
    resetFun,
    handleCurrentChange,
    checkStatusChange,
    toDetail,
    getList,
    checkHandler,
    initEnum,
    sizeChange,
    enumMap,
    columnList,
    initColumns,
    requestColumnsChange,
  }
})
