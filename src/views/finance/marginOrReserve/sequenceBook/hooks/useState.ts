/*
 * @Author: bowen
 * @Date: 2022-09-13 08:35:05
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-22 14:19:18
 * @Description: file content
 */

const useState = () => {
  const searchParams = reactive({
    // 用户id
    userIds: [],
    userId: null,
    // 部门id
    deptIds: [],
    deptId: null,
  })
  return {
    searchParams,
  }
}

export default useState
