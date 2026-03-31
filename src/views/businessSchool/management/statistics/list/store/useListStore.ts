/*
 * @Author: bowen
 * @Date: 2023-03-10 15:02:54
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-10 15:19:27
 * @Description: file content
 */
import { defineStore } from 'pinia'
import { courseStatisticsList } from '@/api/businessSchool'

export const useListStore = defineStore('schoolLessonList', () => {
  const list = ref([])

  const listTotal = ref(0)

  const listLoadingStatus = ref(false)

  const defaultListParams = () => ({
    size: 10,
    current: 1,
    sort: '',
    flagZfb: null,
    moduleId: null,
    subModuleId: null,
    courseName: '',
    lecturerUserName: '',
    flagTask: null,
    uploadDates: [],
  })

  const listParams = reactive(defaultListParams())

  const getList = async () => {
    listLoadingStatus.value = true
    const res: any = await courseStatisticsList(listParams)
    list.value = res.data
    listTotal.value = res.total
    listLoadingStatus.value = false
  }

  const listParamsReset = () => {
    Object.assign(listParams, defaultListParams())
  }


  return {
    list,
    listTotal,
    listLoadingStatus,
    listParams,
    getList,
    listParamsReset,
  }
})
