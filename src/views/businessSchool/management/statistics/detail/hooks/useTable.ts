/*
 * @Author: bowen
 * @Date: 2022-09-05 10:14:19
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-13 16:56:52
 * @Description: table hook
 */

import { reactive, ref } from 'vue'

import { collegeModuleEnumList, collegeModuleList, courseStatisticsDetails } from '@/api/businessSchool'

const useTable = (id) => {
  const data: any = ref([])
  const loading = ref(false)
  const searchParams = reactive({
    current: 1,
    size: 10,
    courseName: null,
    lecturerId: null,
    lecturerName: null,
  })
  const total = ref(0)
  // 获取模块列表&&获取职位列表
  // const getModuleOptions = () => {
  //   collegeModuleEnumList().then((res) => {
  //     if (res.code === 200) {
  //       res.data.foreach((i) => {
  //         if (i.code === data.value.classify) {
  //           classify.value = i.value
  //         }
  //       })
  //     }
  //   })
  //   // 获取子模块
  //   collegeModuleList().then((res) => {
  //     res.data.foreach((j) => {
  //       if (j.id === data.value.classifyA) {
  //         classifyA.value = j.subModuleName
  //       }
  //     })
  //   })
  // }
  const get = async () => {
    loading.value = true
    const res: any = await courseStatisticsDetails({ courseId: id })
    if (res.code == 200) {
      data.value = res.data
      loading.value = false
      total.value = res.data.courseLearningList ? res.data.courseLearningList.length : 0
      // getModuleOptions()
    }
  }

  return {
    data,
    getData: get,
    isLoading: loading,
    searchParams,
    total,
  }
}

export default useTable
