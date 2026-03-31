/*
 * @Author: bowen
 * @Date: 2022-09-05 10:14:19
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-15 13:23:55
 * @Description: 任务统计
 */

import { reactive, ref } from 'vue'

import { taskStatisticsList } from '@/api/businessSchool'

const useTable = () => {
  const defaultData = () => {
    return {
      courseName: null,
      firstDates: [],//首次观看时间
      lastDates: [],//最后观看时间
      deptId: null,//部门id
      userId: null,//人员id
      deptIdList: [],//部门数组
      userName: ''
    }
  }

  const state = reactive({
    data: [],
    searchParams: defaultData(),
    total: 0
  })
  const page = reactive({
    current: 1,
    size: 20,
  })
  const get = async () => {
    const res: any = await taskStatisticsList({ ...page, ...state.searchParams })
    state.data = res.data
    state.total = res.total
  }

  return {
    state,
    getData: get,
    page,
    defaultData
  }
}

export default useTable
