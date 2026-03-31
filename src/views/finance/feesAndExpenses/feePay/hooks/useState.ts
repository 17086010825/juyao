/*
 * @Author: bowen
 * @Date: 2022-09-13 08:35:05
 * @LastEditors: bowen
 * @LastEditTime: 2022-10-08 13:45:36
 * @Description: file content
 */

const useState = () => {
  const waitRemoveList = ref([])
  return {
    waitRemoveList,
  }
}

export default useState
