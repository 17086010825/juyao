/*
 * @Author: bowen
 * @Date: 2022-09-05 10:14:19
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-16 08:27:22
 * @Description: table hook
 */

import { reactive, ref } from 'vue'

import { courseStatisticsList } from '@/api/businessSchool'

const useTable = () => {
  const data = ref([])
  const searchParams = reactive({
    current: 1,
    size: 10,
    courseName: null,
    lecturerUserId: null,
    lecturerUserIds: [],
    lecturerName: null,
  })
  const total = ref(0)
  const get = async () => {
    const res: any = await courseStatisticsList(searchParams)
    data.value = res.data.records
    total.value = res.data.total
  }

  watch(() => searchParams.lecturerUserIds, (nVal) => {
    searchParams.lecturerUserId = nVal[nVal.length - 1]
  })

  return {
    data,
    getData: get,
    searchParams,
    total,
  }
}

export default useTable
