import { router } from '@/router'
/*
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-29 15:27:25
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-25 21:16:50
 * @FilePath: \juyao-platform\src\views\rent\decorationFee\store\index.ts
 * @Description: 装修费摊销
 */

import { defineStore } from 'pinia'
import * as api from '@/api/shopRent'
import { ElMessage, ElMessageBox } from 'element-plus'
import moment from 'moment'
import useEnum from '@/hook/useEnum'
import useJump from '@/hook/useJump'
import useTableColumns from '@/hook/useTableColumns'
import * as columnApi from '@/api/tableColumns'

export const useDecorationFeeStore = defineStore('decorationFee', () => {
  const { initEnum, enumMap } = useEnum()
  const { columnList, initTableColumns } = useTableColumns()
  const { jumpQuery } = useJump()
  const TABLE_COLUMNS_TYPE = 'store_decoration_amortization'
  const val = () => {
    return {
      current: 1,
      contractCode: '', // 合同编号
      documentNo: '', // 单据编号
      houseAddress: '', // 门店地址
      toExamine: 0, // 审核状态 0待审核 1 已审核
      toExamineInter: 2,
      startTime: '',
      endTime: '',
      size: 20,
    }
  }
  const feeState = reactive({
    moment,
    showButton: true,
    loading: false,
    form: {
      startTime: '',
      endTime: '',
    },
    maxHeight: 0,
    tableData: [],

    total: 0,
    listQuery: val(),
    currentRow: {},
    selectTime: '', // 时间查询
    closeAmor: false,
    amortizeId: '',
    proportionDialog: false,
    startTime: false,
    startTimeInfo: {},
    editDialog: false,
    dialogInfo: {},
  })

  // 获取数据
  const getList = async () => {
    const toExamineInter = feeState.listQuery.toExamineInter
    feeState.listQuery.toExamine = toExamineInter === 2 ? null : toExamineInter
    const res = await api.storeDecorationAmortizationPage(feeState.listQuery)
    if (res.code === 200) {
      feeState.tableData = res.data
      feeState.total = res.total
    }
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
  // 查询
  const onSearch = () => {
    feeState.listQuery.current = 1
    getList()
  }

  // 选择摊销开始时间
  const changeStartTime = (row) => {
    feeState.startTime = true
    feeState.startTimeInfo = row
    console.log(row)
  }

  // 审核
  const checkFun = (row) => {
    ElMessageBox.confirm(`确定审核?`, '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    }).then(async () => {
      const res = await api.verifyStore(row.id)
      if (res.code === 200) {
        ElMessage.success(`审核成功`)
        onSearch()
      }
    })
  }
  //反审核
  const noCheckFun = (row) => {
    ElMessageBox.confirm(`确定反审核?`, '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    }).then(async () => {
      const res = await api.storeDocumentsNoCheck(row.id)
      if (res.code === 200) {
        ElMessage.success(`反审核成功`)
        onSearch()
      }
    })
  }
  // storeDocumentsNoCheck

  // 修改
  const dialogChange = (row) => {
    feeState.editDialog = true
    feeState.dialogInfo = row
  }

  // 关闭摊销
  const closeAmortization = (row) => {
    feeState.closeAmor = true
    feeState.amortizeId = row.id
  }

  // 重置搜索条件
  const onReset = () => {
    feeState.listQuery = val()
    getList()
  }

  // 跳转详情页
  const toDetail = (row) => {
    // views/rent/decorationFee/detail.vue
    jumpQuery('decorationFeeDetail', { id: row.id, code: row.contractCode })
  }
  // 分页
  const handleCurrentChange = (e) => {
    feeState.listQuery.current = e
    getList()
  }
  const sizeChange = (size: number) => {
    feeState.listQuery.size = size
    getList()
  }
  // 初始化
  const getInit = () => {
    getList()
    initEnum()
  }

  return {
    feeState,
    handleCurrentChange,
    onSearch,
    onReset,
    toDetail,
    changeStartTime,
    getList,
    checkFun,
    closeAmortization,
    dialogChange,
    columnList,
    getInit,
    enumMap,
    sizeChange,
    getInitColumn,
    requestColumnsChange,
    noCheckFun,
  }
})
