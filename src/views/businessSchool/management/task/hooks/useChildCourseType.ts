/*
 * @Author: bowen
 * @Date: 2022-09-06 09:13:38
 * @LastEditors: bowen
 * @LastEditTime: 2022-09-06 09:16:44
 * @Description: file content
 */

import { ref } from 'vue'
import { collegeModuleList } from '@/api/businessSchool'
const useChildCourseType = () => {
  const data = ref()
  const get = (e) => {
    // 获取子课程类别模块列表
    collegeModuleList({ moduleType: e }).then((res) => {
      data.value = res.data
    })
  }
  return {
    childCourseTypeList: data,
    getChildCourseType: get,
  }
}
export default useChildCourseType
