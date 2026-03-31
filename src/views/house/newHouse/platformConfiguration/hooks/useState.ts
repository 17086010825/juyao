/*
 * @Author: bowen
 * @Date: 2022-09-13 08:35:05
 * @LastEditors: bowen
 * @LastEditTime: 2022-10-21 13:07:04
 * @Description: file content
 */

const useState = () => {
  const searchParams = reactive({
    // 搜索参数
    configurationName: '',
  })
  return {
    searchParams,
  }
}

export default useState
