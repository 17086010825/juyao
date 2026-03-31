/*
 * @Author: bowen
 * @Date: 2022-09-06 09:05:22
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-12 09:18:57
 * @Description: 课程类别
 */

import { ref } from 'vue'
import { collegeModuleEnumList } from '@/api/businessSchool'
const useCourseType = () => {
  const data = ref()
  const current = ref()
  const get = () => {
    // 获取课程类别模块列表
    collegeModuleEnumList().then((res) => {
      data.value = res.data
    })
  }
  return {
    courseTypeList: data,
    currentCourseType: current,
    getCourseType: get,
  }
}
export default useCourseType
