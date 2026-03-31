/*
 * @Author: bowen
 * @Date: 2023-02-22 14:31:56
 * @LastEditors: bowen
 * @LastEditTime: 2023-02-22 14:46:57
 * @Description: 交易详情关闭交易弹窗
 */

import { ElMessage, ElMessageBox } from 'element-plus'

const useCloseTrade = () => {
  /**
   * @description: 关闭弹窗
   * @param {any} fn 关闭方法
   * @return {*}
   */
  function closeTrade(fn: any) {
    return new Promise((resolve, reject) => {
      ElMessageBox.confirm(
        `是否确认关闭交易?<br/><span style="color:var(--el-text-color-placeholder)">关闭交易后不会影响店长操作,例如:操作单据、设置分成</span>`,
        '提示',
        {
          confirmButtonText: '确认',
          cancelButtonText: '取消',
          type: 'warning',
          dangerouslyUseHTMLString: true,
        }
      )
        .then(() => {
          //  方法
          fn()
            .then((res: any) => {
              if (res.code === 200) {
                ElMessage({
                  type: 'success',
                  message: `关闭成功!`,
                })
                resolve(res)
              }
            })
            .catch(() => {
              ElMessage({
                type: 'warning',
                message: `关闭失败!`,
              })
              reject()
            })
        })
        .catch(() => {
          ElMessage({
            type: 'info',
            message: `取消关闭!`,
          })
          reject()
        })
    })
  }
  return {
    closeTrade,
  }
}
export default useCloseTrade
