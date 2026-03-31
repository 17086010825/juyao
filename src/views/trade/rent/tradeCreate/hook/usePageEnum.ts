/*
 * @Description: 文件描述
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2023-02-03 14:18:27
 * @LastEditors: 吴东宇
 * @LastEditTime: 2023-02-03 14:21:08
 */

import useEnum from '@/hook/useEnum'

export function usePageEnum() {
  const { enumMap, initEnum: init } = useEnum()
  function initEnum() {
    init()
    enumMap.value['brokerEnum'] = [
      { code: 1, label: '张三' },
      { code: 2, label: '李四' },
    ]
    enumMap.value['paymentEnum'] = [
      { code: 1, label: '现金' },
      { code: 2, label: '转账' },
    ]
    enumMap.value['region'] = [
      { code: 1, label: '现金' },
      { code: 2, label: '转账' },
    ]
    enumMap.value['area'] = [
      { code: 1, label: '现金' },
      { code: 2, label: '转账' },
    ]
    enumMap.value['price'] = [
      { code: 1, label: '现金' },
      { code: 2, label: '转账' },
    ]
    enumMap.value['houseType'] = [
      { code: 1, label: '现金' },
      { code: 2, label: '转账' },
    ]
    enumMap.value['purpose'] = [
      { code: 1, label: '现金' },
      { code: 2, label: '转账' },
    ]
    enumMap.value['maintenance'] = [
      { code: 1, label: '现金' },
      { code: 2, label: '转账' },
    ]
  }
  return {
    enumMap,
    initEnum,
  }
}
