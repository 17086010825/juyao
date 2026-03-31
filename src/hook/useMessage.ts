import { successMessage } from '@/utils/message'
/*
 * @Author: bowen
 * @Date: 2022-11-04 14:31:54
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-21 09:50:02
 * @Description: file content
 */
import { ElMessage, ElMessageBox } from 'element-plus'

const useMessage = () => {
  const messageBoxLoadingStatus = ref(false)

  /**
   * @description: 表格操作提示
   * @param {*} text 提示文字
   * @param {*} fn 执行方法
   * @param {*} type messageBox type
   * @return {*}
   */
  const messageBox = (
    text: string,
    fn: any,
    type: 'success' | 'error' | 'info' | 'warning',
  ) => {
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
            message: `取消操作!`,
          })
          reject()
        })
    })
  }

  /**
   * @description: 自定义文字提示
   * @param {*} text 提示文字
   * @param {*} fn 执行方法
   * @param {*} type messageBox type
   * @return {*}
   */
  const messageDiyBox = (
    {
      text,
      title,
      successMessage,
      errorMessage,
      confirmButtonText,
      cancelButtonText,
    }: {
      text: string
      title: string
      successMessage: string
      errorMessage: string
      confirmButtonText?: string
      cancelButtonText?: string
    },
    fn: any,
    type: 'success' | 'error' | 'info' | 'warning',
  ) => {
    return new Promise((resolve, reject) => {
      ElMessageBox.confirm(text, title, {
        distinguishCancelAndClose: true,
        confirmButtonText: confirmButtonText || '确定',
        cancelButtonText: cancelButtonText || '取消',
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
                  message: successMessage,
                })
                resolve(res)
              }
            })
            .catch(() => {
              ElMessage({
                type: 'warning',
                message: errorMessage,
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
            message: `取消操作!`,
          })
          reject()
        })
    })
  }

  const showSuccessTip = (title, subTile) => {
    const htmlStr = `
    <div class="jy-success-tip">
      <svg class="svg" data-v-1c4018ae="" width="40" height="40" xmlns="http://www.w3.org/2000/svg" class="icon"><g fill="none" fill-rule="evenodd"><rect fill="#5FA0FF" width="40" height="40" rx="20"></rect><path fill-opacity=".01" fill="#FFF" fill-rule="nonzero" d="M9.167 9.167h21.667v21.667H9.167z"></path><path d="M11.173 13.333a11.255 11.255 0 0 0-2.006 6.447c0 6.104 4.788 11.053 10.695 11.053 1.347 0 2.637-.257 3.825-.728m4.831-3.438a10.76 10.76 0 0 0 2.315-6.684c0-5.974-4.85-10.816-10.834-10.816-2.147 0-4.149.623-5.832 1.699" stroke="#FFF" stroke-width="2.004"></path><path d="M20 14.583A5.417 5.417 0 0 0 14.583 20M20 25.417A5.417 5.417 0 0 0 25.417 20" stroke="#FFF" stroke-width="2.004" stroke-linecap="square"></path><path fill="#FFF" d="m20.98 12.286-.023 4.577 2.7-2.307zM27.166 24.933l3.056 2.991-3.877.717z"></path></g></svg>
      <div class="title">${title}</div>
      <div class="sub-title">${subTile}</div>
    </div>`
    ElMessageBox.alert(htmlStr, {
      showConfirmButton: false,
      dangerouslyUseHTMLString: true,
    }).catch(() => {
      console.log('close showSuccessTip')
    })
  }
  return {
    messageBoxLoadingStatus,
    messageBox,
    messageDiyBox,
    showSuccessTip,
  }
}
export default useMessage
