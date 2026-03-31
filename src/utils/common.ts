/*
 * @Description: 公共utils
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-06-09 14:37:39
 * @LastEditors: sunye 1296890136@qq.com
 * @LastEditTime: 2022-09-08 10:02:19
 */

/**
 * 深拷贝
 * @param {*} target
 * @returns
 */
export const deepClone = (target) => {
  let result
  if (typeof target === 'object') {
    if (Array.isArray(target)) {
      result = []
      for (const i in target) {
        result.push(deepClone(target[i]))
      }
    } else if (target === null) {
      result = null
    } else if (target.constructor === RegExp) {
      result = target
    } else {
      result = {}
      for (const i in target) {
        result[i] = deepClone(target[i])
      }
    }
  } else {
    result = target
  }
  return result
}

// 对象属性复制（浅拷贝）leftAssign({a: '', b: '2'}, {a: 2, b: null, c: 3}) =>>> {a: 2, b: '2'}
export const leftAssign = (arrA, arrB) => {
  const source = deepClone(arrA)
  Object.keys(source).forEach((key) => {
    source[key] = arrB[key] || source[key]
  })
  return source
}

/**
 * 根据装修字典dicValue转换成dicLabel
 * @param dictList: Array
 * @param field: Array
 */
export const dictConvert = (dictList = [], fields = []) => {
  const arr = []
  fields.forEach((v) => {
    const find = dictList.find((d) => d.dicValue === v) || {}
    if (find.dicValue) {
      arr.push(find.dicLabel)
    }
  })
  return arr.join(',')
}
/**
 * 根据进制权限判断权限-商学院
 * empty(0,  "空"),
 * preview(1,  "预览"), //1
 * update(1<<1,  "编辑/修改"),//2
 * replace(1<<2, "更换视频源"),//4
 * delete(1<<3,  "删除"),//8
 * off_the_shelf(1<<4,  "下架"),//16
 * push(1<<5,  "热推"),//32
 * on_push(1<<9,"已热推")
 * enable(1<<6,  "启用"),//64
 * disabled(1<<7,"禁用"),//128
 * on_the_shelf(1<<8,"上架"),//256
 */

export const getHexAuth = (w, number) => {
  const list = []
  for (let i = 1; ; i++) {
    const x = w >> i
    const y = x << i
    if (w !== y) {
      list.push(w - y)
      w = y
    }
    if (y === 0) {
      break
    }
  }
  return list.includes(number)
}
