/*
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-11-15 14:53:13
 * @LastEditors: sunye
 * @LastEditTime: 2023-01-14 09:12:08
 * @FilePath: \juyao-platform\src\views\port\matching\store\useMatchingStore.ts
 * @Description: 账号匹配
 */

import { defineStore } from 'pinia'
import { ElMessage, ElMessageBox } from 'element-plus'
import { ListQuery } from './../../../backmanagement/config/process/type'
import type { Ref } from 'vue'

export const useMatchingStore = defineStore('matching', () => {
  const defaultData = () => {
    return {
      name: [],
      deptName: '',
      id: '',
      current: 1,
      size: 10,
    }
  }
  const mathState = reactive({
    loading: false,
    total: 0,
    tableData: [],
    listQuery: defaultData(),
  })
  const defaultParams = reactive({
    addDialog: false,
  })
  const columnList = ref([
    { prop: 'name', label: '人员姓名', minWidth: 100 },
    { prop: 'dept', label: '人员部门', minWidth: 100 },
    { prop: 'id', label: '58经纪人ID', minWidth: 100 },
  ])
  // 新增
  const onAdd = () => {
    defaultParams.addDialog = true
  }
  // 人员选择
  const peopleChange = (e) => {
    console.log('🚀 ~ file: useStatisticsStore.ts ~ line 35 ~ peopleChange ~ e', e)
  }
  // 部门选择
  const handleDeptChange = (e) => {
    console.log('🚀 ~ file: useStatisticsStore.ts ~ line 40 ~ handleDeptChange ~ e', e)
  }
  // 查询
  const onSearch = () => {
    mathState.listQuery.current = 1
  }
  // 清空
  const onReset = () => {
    mathState.listQuery = defaultData()
  }
  // 分页
  const handleCurrentChange = () => {
    console.log(123)
  }
  const sizeChange = () => {
    console.log(123)
  }

  return {
    mathState,
    onSearch,
    onReset,
    handleCurrentChange,
    sizeChange,
    onAdd,
    peopleChange,
    handleDeptChange,
    columnList,
    defaultParams,
  }
})
