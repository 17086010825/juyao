/*
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-27 10:57:59
 * @LastEditors: sunye 1296890136@qq.com
 * @LastEditTime: 2022-12-05 09:57:41
 * @FilePath: \juyao-platform\src\views\rent\rentExchange\store\index.ts
 * @Description: 房租兑费摊销
 */
import { defineStore } from 'pinia'
import { ElMessage, ElMessageBox } from 'element-plus'
import moment from 'moment'
import { useRouter } from 'vue-router'
import * as columnApi from '@/api/tableColumns'
import * as api from '@/api/shopRent'
import useJump from '@/hook/useJump'
import useEnum from '@/hook/useEnum'
import useTableColumns from '@/hook/useTableColumns'

export const rentExchangeStore = defineStore('rentExchange', () => {
  const router = useRouter()
  const { initEnum, enumMap } = useEnum()
  const { columnList, initTableColumns } = useTableColumns()
  const { jumpQuery } = useJump()
  const TABLE_COLUMNS_TYPE = 'store_amortization_document'
  const getVal = () => {
    return {
      contractCode: '', // 合同编号
      documentNo: '', // 单据编号
      houseAddress: '', // 门店地址
      endDate: [],
      startDate: [],
      toExamine: 0, // 审核状态 0待审核 1 已审核}
      toExamineInter: 2,
    }
  }
  const exState = reactive({
    moment,
    showButton: true,
    loading: false,
    maxHeight: 0,
    tableData: [],
    pageSize: {
      size: 20,
      current: 1,
    },

    listQuery: getVal(),
    total: 0,
    dialogType: 0,
    showDialog: false,
    currentRow: {},
    closeAmor: false,
    amortizeId: '',
    proportionDialog: false,
    startTime: false,
    startTimeInfo: {},
  })

  // 获取数据
  const getList = () => {
    const toExamineInter = exState.listQuery.toExamineInter
    exState.listQuery.toExamine = toExamineInter === 2 ? null : toExamineInter
    api.storeAmortizationDocumentPage({ ...exState.listQuery, ...exState.pageSize }).then((res) => {
      exState.tableData = res.data
      exState.total = res.total
    })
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
  // 获取当月最后一天
  const getEndDate = (date) => {
    const days = moment(date, 'YYYY-MM').daysInMonth()
    return `${date}-${days.toString().padStart(2, '0')}`
  }
  // 跳转详情
  const toDetail = (row) => {
    // views/rent/rentExchange/detail.vue
    jumpQuery('rentExchangeDetail', { id: row.id, code: row.contractCode })
  }

  // 搜索
  const search = () => {
    exState.pageSize.current = 1
    getList()
  }
  // 重置搜索条件
  const resetFun = () => {
    exState.listQuery = getVal()
    getList()
  }

  // 选择摊销开始时间
  const changeStartTime = (row) => {
    exState.startTime = true
    exState.startTimeInfo = row
  }
  // 关闭摊销
  const closeAmortization = (row) => {
    exState.closeAmor = true
    exState.amortizeId = row.id
  }
  // 审核
  const checkHandler = (row) => {
    ElMessageBox.confirm(`确定审核通过`, { type: 'warning' }).then(() => {
      api.storeAmortizationDocumentUpdateToExamine(row.id).then((res) => {
        ElMessage.success(`审核成功`)
        search()
      })
    })
  }
  // 反审核
  const deApprove = (row) => {
    ElMessageBox.confirm(`确定反审核`, { type: 'warning' }).then(() => {
      api.storeDocumentsNoCheck(row.id).then((res) => {
        ElMessage.success(`反审核成功`)
        search()
      })
    })
  }
  // 分页
  const handleCurrentChange = (current: number) => {
    exState.pageSize.current = current
    getList()
  }
  const sizeChange = (size) => {
    exState.pageSize.size = size
    getList()
  }
  // 初始化
  const getInit = () => {
    getList()
    initEnum()
    initTableColumns(TABLE_COLUMNS_TYPE)
  }

  return {
    exState,
    handleCurrentChange,
    search,
    resetFun,
    getList,
    toDetail,
    changeStartTime,
    closeAmortization,
    checkHandler,
    deApprove,
    columnList,
    sizeChange,
    getInit,
    enumMap,
    requestColumnsChange,
  }
})
