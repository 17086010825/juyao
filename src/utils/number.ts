/*
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-26 13:23:02
 * @LastEditors: sunye 1296890136@qq.com
 * @LastEditTime: 2022-09-26 13:54:34
 * @FilePath: \juyao-platform\src\utils\number.ts
 * @Description: 数字处理
 */
//数字千位分割
export function formatNumber(num) {
  if (num) {
    if (!/^(\+|-)?(\d+)(\.\d+)?$/.test(num)) {
      return num
    }
    let a = RegExp.$1,
      b = RegExp.$2,
      c = RegExp.$3
    const re = new RegExp('(\\d)(\\d{3})(,|$)')
    while (re.test(b)) b = b.replace(re, '$1,$2$3')
    return `${a}${b}${c}`
  } else {
    return `${num}.00`
  }
}

//小数点保留后俩为并且不足补0
export function toDecimal(x) {
  if (x) {
    const f = Number.parseFloat(x)
    if (Number.isNaN(f)) {
      return ''
    }
    const a = Math.round(x * 100) / 100
    let s = a.toString()
    let rs = s.indexOf('.')
    if (rs < 0) {
      rs = s.length
      s += '.'
    }
    while (s.length <= rs + 2) {
      s += '0'
    }
    return s
  } else {
    return 0.0
  }
}
