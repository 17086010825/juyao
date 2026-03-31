/*
 * @Author: bowen
 * @Date: 2022-10-21 08:29:47
 * @LastEditors: bowen
 * @LastEditTime: 2022-11-01 09:14:47
 * @Description: file content
 */
import { ElMessage, ElMessageBox } from 'element-plus'

const useMessage = () => {
  const messageBoxLoadingStatus = ref(false)

  /**
   * @description:
   * @param {*} text 提示文字
   * @param {*} fn 执行方法
   * @param {*} type messageBox type
   * @return {*}
   */
  const messageBox = (text: string, fn: any, type: 'success' | 'error' | 'info' | 'warning') => {
    return new Promise((resolve, reject) => {
      ElMessageBox.confirm(`确定${text}此项?`, '提示', {
        distinguishCancelAndClose: true,
        confirmButtonText: '确定',
        cancelButtonText: '取消',
        type,
      })
        .then(() => {
          messageBoxLoadingStatus.value = true
          //  方法
          fn()
            .then((res: any) => {
              if (res.code === 200) {
                ElMessage({
                  type: 'success',
                  message: `${text}成功!`,
                })
                resolve(res)
              }
            })
            .catch(() => {
              ElMessage({
                type: 'warning',
                message: `${text}失败!`,
              })
              reject()
            })
            .finally(() => {
              messageBoxLoadingStatus.value = false
            })
        })
        .catch(() => {
          ElMessage({
            type: 'info',
            message: `取消 ${text}!`,
          })
          reject()
        })
    })
  }
  return {
    messageBoxLoadingStatus,
    messageBox,
  }
}
export default useMessage
