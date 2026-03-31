/*
 * @Description: 文件描述
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2022-09-02 16:07:12
 * @LastEditors: 吴东宇
 * @LastEditTime: 2022-09-05 15:46:37
 */
// 延迟函数
export const delay = (timeout: number) => new Promise((resolve) => setTimeout(resolve, timeout))

// 防抖函数
export const debounce = (fn: () => Fn, timeout: number) => {
  let timmer: TimeoutHandle
  return () => {
    timmer ? clearTimeout(timmer) : null
    timmer = setTimeout(fn, timeout)
  }
}
