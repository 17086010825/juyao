/*
 * @Author: bowen
 * @Date: 2022-09-13 08:35:05
 * @LastEditors: sunye 1296890136@qq.com
 * @LastEditTime: 2022-09-15 13:26:48
 * @Description: file content
 */

import { dicDataOne } from '@/api/port'

const useState = () => {
  const portSupplierList = ref()
  /**
   * @description:获取供应商
   * @return {*}
   */
  const get = () => {
    dicDataOne('post_supplier').then((res) => {
      if (res.code === 200) {
        portSupplierList.value = res.data
      }
    })
  }
  return {
    portSupplierList,
    getPortSupplierList: get,
  }
}

export default useState
