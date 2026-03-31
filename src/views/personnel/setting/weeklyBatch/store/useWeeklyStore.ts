/*
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-12-08 08:36:01
 * @LastEditors: sunye
 * @LastEditTime: 2023-01-12 09:49:07
 * @FilePath: \juyao-platform\src\views\personnel\setting\weeklyBatch\store\useWeeklyStore.ts
 * @Description: 周批次设置
 */
import { defineStore } from 'pinia'
import { ElMessage, ElMessageBox } from 'element-plus'
import * as api from '@/api/personnel'
import useInitEnum from '@/hook/useEnum'

export const useWeeklyStore = defineStore('weekly', () => {
  const { initEnum, enumMap } = useInitEnum()
  const dataDefault = () => {
    return {
      batchCode: '',
      dateList: [],
      dateType: '',
      size: 20,
      current: 1,
    }
  }
  const weeklyState = reactive({
    loading: false,
    total: 0,
    listQuery: dataDefault(),
    tableData: [],
  })
  const dialogState = reactive({
    addWeeklyDialog: false,
  })
  const columnList = reactive([
    { fieldName: 'batchCode', fieldValue: '批次号', width: 100 },
    { fieldName: 'batchStartDate', fieldValue: '周期批次起始日期', width: 150 },
    { fieldName: 'batchEndDate', fieldValue: '周期批次截止日期', width: 150 },
    { fieldName: 'calcStartDate', fieldValue: '允许核算起始日期', width: 150 },
    { fieldName: 'calcEndDate', fieldValue: '允许核算截止日期', width: 150 },
    { fieldName: 'issueStartDate', fieldValue: '允许核发起始日期', width: 150 },
    { fieldName: 'issueEndDate', fieldValue: '允许核发截止日期', width: 150 },
    { fieldName: 'createTime', fieldValue: '创建时间', width: 180 },
    { fieldName: 'createByName', fieldValue: '创建人', width: 100 },
  ])

  /* 获取分页数据 */
  const getList = async () => {
    weeklyState.loading = true
    const res: any = await api.wageBatchConfigsPage(weeklyState.listQuery)
    weeklyState.tableData = res.data
    weeklyState.total = res.total
    weeklyState.loading = false
  }

  /* 删除 */
  const delFun = (row) => {
    ElMessageBox.confirm('确定删除此项?', '提示', {
      distinguishCancelAndClose: true,
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    })
      .then(() => {
        api.wageBatchConfigsRecord(row.id, row.version).then((res) => {
          ElMessage.success('删除成功')
          getList()
        })
      })
      .catch()
  }

  /* 查询 */
  const search = () => {
    weeklyState.listQuery.current = 1
    getList()
  }

  /* 重置 */
  const resetFun = () => {
    weeklyState.listQuery = dataDefault()
    getList()
  }

  /* 分页 */
  const handleCurrentChange = (current) => {
    weeklyState.listQuery.current = current
    getList()
  }
  const sizeChange = (size) => {
    weeklyState.listQuery.current = 1
    weeklyState.listQuery.size = size
    getList()
  }

  /* 初始化执行 */
  const getInit = () => {
    initEnum()
    getList()
  }

  return {
    weeklyState,
    getInit,
    enumMap,
    handleCurrentChange,
    sizeChange,
    search,
    resetFun,
    columnList,
    delFun,
    dialogState,
    getList,
  }
})
