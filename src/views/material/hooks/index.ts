// 获取枚举
import Vue from 'vue'

function getEnum(arr, code) {
  code = String(code)
  const options = {}
  arr.forEach((ele: any) => {
    options[ele.code] = ele.status
  })
  return { srcEnum: arr, options, data: arr.find((e) => e.code === code) || {} }
}
// 工程工种人工配置 审核状态枚举
export const getEngineeringConfigMap = () => {
  return {
    '0': 'success',
    '': 'primary',
    null: 'primary',
    '1': 'primary',
    '2': 'success',
    '3': 'danger',
  }
}
// 设计图 审核状态枚举
export const getBluePrintMap = (code = '') => {
  const arr = [
    { code: '0', status: 'primary', name: '待提交' },
    { code: '1', status: 'primary', name: '提交待审核' },
    { code: '2', status: 'success', name: '店长通过' },
    { code: '3', status: 'danger', name: '店长驳回' },
    { code: '4', status: 'success', name: '限时总监通过' },
    { code: '5', status: 'danger', name: '限时总监驳回' },
    { code: '6', status: 'success', name: '行政经理通过' },
    { code: '7', status: 'danger', name: '行政经理驳回' },
  ]
  return getEnum(arr, code)
}

export function showBtnHandler(number, w) {
  // const limits = [1, 2, 4, 8, 16, 32, 64, 128, 256, 512]
  // 1-查看；2-提交；4-删除；8-关闭；16-审核；32-驳回；64-反审核 256:修改,512:撤销修改,
  // 1024:出纳付款,2048:期初,4096:缴纳,8192:支出,16384:出纳收款,32768:确认,65536:反确认,131072:查看历史
  // List<Integer> list = Lists.newArrayList();
  const list = []
  for (let i = 1; ; i++) {
    const x = w >> i
    const y = x << i
    if (w !== y) {
      list.push(w - y)
      w = y
    }
    if (y === 0) {
      // console.log(i)
      break
    }
  }
  // console.log(list)
  return list.includes(number)
}

/*
 * @Description: 装修相关方法
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2021-12-28 15:03:41
 * @LastEditors: 吴东宇
 * @LastEditTime: 2021-12-28 15:04:50
 */

// 根据屏幕可视区域高度 对应dialog内的表格的高度
export const getTableHeight = () => {
  const winHeight = window.innerHeight
  if (winHeight >= 937) {
    return 500
  } else if (winHeight > 700) {
    return 400
  } else {
    return 300
  }
}

// 是否基本数据类型
export const isStatic = (val) => {
  return (
    typeof val === 'number' ||
    typeof val === 'boolean' ||
    typeof val === 'string' ||
    typeof val === 'bigint' ||
    typeof val === 'symbol' ||
    val === null
  )
}

// 获取原始数据类型字符串格式
export const getRawType = (val) => {
  if (isStatic(val)) {
    return typeof val
  } else {
    if (Array.isArray(val)) {
      return 'array'
    }
    if (val instanceof Date) {
      return 'date'
    }
    if (val instanceof RegExp) {
      return 'regexp'
    }
    return 'object'
  }
}

// 获取数组中 指定的对象元素
export const findByKey = (obj, key, val, queryData) => {
  const type = getRawType(obj)
  if (type === 'array') {
    const data = obj.find((e) => e[key] === val) || {}
    const { key: getKey } = queryData
    if (getKey) {
      return data[getKey] || ''
    }
    return data
  }
  return {}
}

export const generateUUID = () => {
  let d = Date.now()
  const uuid = 'xxxxxxxx-xxxx-4xxx-yxxx-xxxxxxxxxxxx'.replace(/[xy]/g, (c) => {
    const r = (d + Math.random() * 16) % 16 | Math.trunc(0)
    d = Math.floor(d / 16)
    return (c === 'x' ? r : (r & 0x3) | 0x8).toString(16)
  })
  return uuid
}

// 对象数组去重
export function objArrUnique(arr = [], uniId = 'id') {
  const res = new Map()
  return arr.filter((item) => !res.has(item[uniId]) && res.set(item[uniId], 1))
}
