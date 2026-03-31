/*
 * @Description: 
 * @Version: 1.0
 * @Author: sunye
 * @Date: 2023-03-29 15:02:02
 * @LastEditors: sunye
 * @LastEditTime: 2023-04-13 13:53:45
 */
import { defineStore } from 'pinia'
import useEnum from '@/hook/useEnum'
import * as api from "@/api/personnel"
export const useRecordStore = defineStore('record', () => {
  const { initEnum, enumMap } = useEnum()
  const defaultData = () => {
    return {
      date: [],
      time: [],
      postIds: [],
      addressIds: [],
      operateDates: [],//操作时间
      createDates: [],//创建时间
      interviewDates: [],//面试时间
    }
  }
  const recordState = reactive({
    listQuery: defaultData(),
    total: 0,
    tableData: [],
    dataType: 1

  })
  const page = reactive({
    size: 20,
    current: 1,
    checkState: 99,
    status: null
  })


  const dateTypeList = reactive([
    { id: 1, name: '操作时间' },
    { id: 2, name: '创建时间' },
    { id: 3, name: '面试时间' },
  ])

  // 获取列表
  const geList = async () => {
    const res = await api.interviewPage({ ...recordState.listQuery, ...page })
    recordState.tableData = res.data
    recordState.total = res.total
  }

  // 查询
  const onSearch = () => {
    // 根据选择类型选择时间
    if (recordState.dataType === 1) {
      recordState.listQuery.interviewDates = []
      recordState.listQuery.createDates = []
      recordState.listQuery.operateDates = recordState.listQuery.date
    } else if (recordState.dataType === 2) {
      recordState.listQuery.operateDates = []
      recordState.listQuery.interviewDates = []
      recordState.listQuery.createDates = recordState.listQuery.time
    } else if (recordState.dataType === 3) {
      recordState.listQuery.operateDates = []
      recordState.listQuery.createDates = []
      recordState.listQuery.interviewDates = recordState.listQuery.time
    }
    page.current = 1
    geList()
  }
  // 重置
  const onReset = () => {
    recordState.listQuery = defaultData()
  }

  // 分页
  const handleCurrentChange = (current) => {
    page.current = current
    geList()
  }
  const sizeChange = (size) => {
    page.size = size
    page.current = 1
    geList()
  }

  // 监听时间选择类型
  watch(() => page.checkState, (nVal) => {
    console.log("🚀 ~ file: useRecordStore.ts:75 ~ watch ~ nVal:", typeof nVal)
    page.status = nVal === 99 ? '' : nVal
    geList()
  })
  return {
    recordState,
    page,
    handleCurrentChange,
    sizeChange,
    onSearch,
    onReset,
    dateTypeList,
    geList,
    initEnum,
    enumMap,
  }
})