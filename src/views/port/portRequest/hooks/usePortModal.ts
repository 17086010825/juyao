/*
 * @Author: bowen
 * @Date: 2022-09-16 13:34:51
 * @LastEditors: bowen
 * @LastEditTime: 2022-09-20 13:21:00
 * @Description: file content
 */
const usePortModal = () => {
  const modal = reactive({
    visible: false,
  })
  return {
    portModal: modal,
  }
}
export default usePortModal
