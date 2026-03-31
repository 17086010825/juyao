import { reactive, ref } from 'vue'
/*
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-11-10 15:05:09
 * @LastEditors: sunye 1296890136@qq.com
 * @LastEditTime: 2022-11-15 13:13:13
 * @FilePath: \juyao-platform\src\views\port\statistics\store\useSttisticsStore.ts
 * @Description: 端口统计
 */
import { defineStore } from 'pinia'
import useEnum from '@/hook/useEnum'
import { ElMessage, ElMessageBox } from 'element-plus'

export const useStatisticsStore = defineStore('portStatistics', () => {
  const { initEnum, enumMap } = useEnum()
  const defaultData = () => {
    return {
      queryDate: '',
      size: 10,
      current: 1,
      portSupplier: '',
      name: [],
      deptName: '',
      dept: '',
      time: '',
    }
  }
  const statisticState = reactive({
    tableData: [],
    loading: false,
    total: 0,
    listQuery: defaultData(),
  })

  const dialogParams = reactive({
    addDialog: false,
  })

  const columnList = ref([
    { prop: 'name', label: '人员姓名', minWidth: '100' },
    { prop: 'dept', label: '人员部门', minWidth: '100' },
    { prop: 'name', label: '职务', minWidth: '100' },
    // TODO:本人权限
    { prop: 'name', label: '58商品名称', minWidth: '100' },
    // TODO:本人以上权限
    { prop: 'name', label: '内网端口名称', minWidth: '100' },
    { prop: 'name', label: '服务时间', minWidth: '100' },
    { prop: 'name', label: '内网状态', minWidth: '100' },
    { prop: 'name', label: '隐号状态', minWidth: '100' },
    { prop: 'name', label: '入职时间', minWidth: '100' },
    { prop: 'name', label: '复职时间', minWidth: '100' },
  ])
  // 人员选择
  const peopleChange = (e) => {
    console.log('🚀 ~ file: useStatisticsStore.ts ~ line 35 ~ peopleChange ~ e', e)
  }
  // 部门选择
  const handleDeptChange = (e) => {
    console.log('🚀 ~ file: useStatisticsStore.ts ~ line 40 ~ handleDeptChange ~ e', e)
  }
  // 新增（文职权限）
  const onAdd = () => {
    dialogParams.addDialog = true
  }
  // 查询
  const onSearch = () => {
    statisticState.listQuery.current = 1
    console.log('statisticState.listQuery.name', statisticState.listQuery.name)
  }
  // 清空
  const onReset = () => {
    statisticState.listQuery = defaultData()
  }
  // 分页
  const handleCurrentChange = () => {
    console.log(123)
  }
  const sizeChange = () => {
    console.log(123)
  }
  return {
    statisticState,
    handleCurrentChange,
    onSearch,
    onReset,
    sizeChange,
    initEnum,
    enumMap,
    peopleChange,
    handleDeptChange,
    columnList,
    dialogParams,
    onAdd,
  }
})
