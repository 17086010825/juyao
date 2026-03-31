/*
 * @Description: 降价房通知
 * @Date: 2023-02-08 15:55:39
 * @LastEditors: sunye
 * @LastEditTime: 2023-02-08 17:54:45
 * @FilePath: \juyao-platform\src\views\house\second\lowPrice\store\useLowPriceStore.ts
 */

import { defineStore } from 'pinia'
import { ElMessage, ElMessageBox } from 'element-plus'
import { queryList } from '@/api/house/second/detail'

export const useLowPriceStore = defineStore('lowPrice', () => {
  const lowState = reactive({
    visible: true,
    loading: false,
    total: 0,
    tableData: [],
    listQuery: {
      current: 1,
      size: 20,
      status: 1,
      flag: false,
    },
  })

  // 获取降价列表
  const getList = async () => {
    // flag 今日传true,15日传false
    lowState.listQuery.flag = lowState.listQuery.status === 1 ? true : false
    const res = await queryList(lowState.listQuery)
    lowState.tableData = res.data || []
    lowState.total = res.total
  }

  // 分页
  const handleCurrentChange = (current) => {
    lowState.listQuery.current = current
    getList()
  }
  const sizeChange = (size) => {
    lowState.listQuery.current = 1
    lowState.listQuery.size = size
  }

  watch(
    () => lowState.listQuery.status,
    (nVal) => {
      getList()
    }
  )

  return {
    lowState,
    getList,
    handleCurrentChange,
    sizeChange,
  }
})
