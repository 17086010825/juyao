/*
 * @Description: 表单相关校验方法
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-10-09 10:09:23
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-20 18:59:41
 */

interface ValidateFormRule {
  // 是否必填
  required: boolean
  // 输入最小字符数量
  min?: number
  // 允许输入的最大字符数量
  max?: number
  // 校验函数
  validator?: any
  // 必填信息
  rMessage?: string
  // 错误信息
  message?: string
  // 触发方式
  trigger: 'change'
}

/**
 * 校验最大只能输入8位并且是数字类型
 * @param {*} rule
 * @param {*} value
 * @param {*} callback
 */
export const checkEightNumberMax = (rule: any, value: any, callback: any) => {
  if (!Number.isInteger(value) && value) {
    callback(new Error('请输入数字'))
  } else {
    if (value && `${value}`.length > 8) {
      callback(new Error('最大位数为8位'))
    } else {
      callback()
    }
  }
}

/**
 * 校验手机号码（非必填）
 * @param {*} rule
 * @param {*} value
 * @param {*} callback
 */
// export const checkTel = (rule: any, value: any, callback: any) => {
//   const reg = /^[1][3,4,5,7,8,9,6][0-9]{9}$/
//   if (value && !reg.test(value)) {
//     callback(new Error('请输入正确的电话号'))
//   } else {
//     callback()
//   }
// }

/**
 * 校验电话号
 * @param {ValidateFormRule} rule
 * @param {*} value
 * @param {*} callback
 */
export const checkTel = (rule: ValidateFormRule, value: any, callback: any) => {
  // 必填校验
  if (rule.required && isEmpty(value)) {
    callback(new Error(rule.rMessage))
    return
  }

  // 非必填校验
  if (!rule.required && isEmpty(value)) {
    callback()
    return
  }

  const reg = /^[1][3,4,5,7,8,9,6][0-9]{9}$/
  if (!reg.test(value)) {
    callback(new Error('请输入正确的电话号'))
  } else {
    callback()
  }
}

/**
 * 校验数字最大值
 * @param {ValidateFormRule} rule
 * @param {*} value
 * @param {*} callback
 */
export const checkNumber = (
  rule: ValidateFormRule,
  value: any,
  callback: any,
) => {
  // 必填校验
  if (rule.required && isEmpty(value)) {
    callback(new Error(rule.rMessage))
    return
  }

  // 非必填校验
  if (!rule.required && isEmpty(value)) {
    callback()
    return
  }

  if (+value > +rule.max) {
    callback(new Error(`最大值不能超过${rule.max}`))
  } else if (+value < +rule.min) {
    callback(new Error(`最小值不能小于${rule.min}`))
  } else {
    callback()
  }
}

/**
 * 校验字数
 * @param {ValidateFormRule} rule
 * @param {*} value
 * @param {*} callback
 */
export const checkTextLen = (
  rule: ValidateFormRule,
  value: any,
  callback: any,
) => {
  // 必填校验
  if (rule.required && isEmpty(value)) {
    callback(new Error(rule.rMessage))
    return
  }

  // 非必填校验
  if (!rule.required && isEmpty(value)) {
    callback()
    return
  }

  if (value.length > +rule.max) {
    callback(new Error(`${rule.min}~${rule.max}字数之间`))
  } else if (value.length < +rule.min) {
    callback(new Error(`${rule.min}~${rule.max}字数之间`))
  } else {
    callback()
  }
}

/**
 * 校验手机号码（必填）
 * @param {*} rule
 * @param {*} value
 * @param {*} callback
 */
export const checkTelRequired = (rule: any, value: any, callback: any) => {
  const reg = /^[1][3,4,5,7,8,9,6][0-9]{9}$/
  if (!reg.test(value)) {
    callback(new Error('请输入正确的电话号'))
  } else {
    callback()
  }
}

// 校验用户名
export const checkUserName = (rule: any, value: any, callback: any) => {
  const reg = /^\w+$/
  if (rule.min > `${value}`.length) {
    callback(
      new Error(`请输入数字、字母或下划线,${rule.min}-${rule.max}个字符之间`),
    )
  } else if (rule.max < `${value}`.length) {
    callback(
      new Error(`请输入数字、字母或下划线,${rule.min}-${rule.max}个字符之间`),
    )
  } else if (!reg.test(value)) {
    callback(
      new Error(`请输入数字、字母或下划线,${rule.min}-${rule.max}个字符之间`),
    )
  } else {
    callback()
  }
}

// 数字字母下划线
export const checkChineseLetterNumberRule = (
  rule: any,
  value: any,
  callback: any,
) => {
  const reg = /^[\da-zA-Z\u4E00-\u9FA5]+$/
  if (!reg.test(value)) {
    callback(new Error(rule.message))
  } else {
    callback()
  }
}

// 判断是否是Null和undefined
export const isEmpty = (value) => {
  return !value && value !== 0
}

// 判断身份证号
export const checkIdCard = (
  rule: ValidateFormRule,
  value: any,
  callback: any,
) => {
  const whiteList = ['220103198812240425']

  // 必填校验
  if (rule.required && isEmpty(value)) {
    callback(new Error(rule.rMessage))
    return
  }

  // 非必填校验
  if (!rule.required && isEmpty(value)) {
    callback()
    return
  }

  // 身份证白名单
  if (value && whiteList.includes(value.toString())) {
    callback()
    return
  }

  const idCard = value.toUpperCase()

  // 长度或格式校验
  const reg = /(^\d{15}$)|(^\d{17}(\d|X|x)$)/

  // 地区校验
  const aCity = {
    11: '北京',
    12: '天津',
    13: '河北',
    14: '山西',
    15: '内蒙古',
    21: '辽宁',
    22: '吉林',
    23: '黑龙江',
    31: '上海',
    32: '江苏',
    33: '浙江',
    34: '安徽',
    35: '福建',
    36: '江西',
    37: '山东',
    41: '河南',
    42: '湖北',
    43: '湖南',
    44: '广东',
    45: '广西',
    46: '海南',
    50: '重庆',
    51: '四川',
    52: '贵州',
    53: '云南',
    54: '西藏',
    61: '陕西',
    62: '甘肃',
    63: '青海',
    64: '宁夏',
    65: '新疆',
    71: '台湾',
    81: '香港',
    82: '澳门',
    91: '国外',
  }

  // 出生日期验证
  const sBirthday = `${idCard.slice(6, 10)}-${Number(
    idCard.slice(10, 12),
  )}-${Number(idCard.slice(12, 14))}`.replace(/-/g, '/')
  const d = new Date(sBirthday)

  // 身份证号码校验 最后4位  包括最后一位的数字/字母X
  let sum = 0
  const weights = [7, 9, 10, 5, 8, 4, 2, 1, 6, 3, 7, 9, 10, 5, 8, 4, 2]
  const codes = '10X98765432'
  for (let i = 0; i < idCard.length - 1; i++) {
    sum += idCard[i] * weights[i]
  }

  // 计算出来的最后一位身份证号码
  const last = codes[sum % 11]

  let errorMsg = ''
  if (!reg.exec(idCard)) {
    errorMsg = '你输入的身份证长度或格式错误'
  } else if (!aCity[Number.parseInt(idCard.slice(0, 2))]) {
    errorMsg = '你的身份证地区非法'
  } else if (
    sBirthday !== `${d.getFullYear()}/${d.getMonth() + 1}/${d.getDate()}`
  ) {
    errorMsg = '身份证上的出生日期非法'
  } else if (idCard[idCard.length - 1] !== last) {
    errorMsg = '你输入的身份证号非法'
  }
  errorMsg !== '' ? callback(new Error(errorMsg)) : callback()
}

/**
 * 校验邮箱
 * @param {*} rule
 * @param {*} value
 * @param {*} callback
 */
export const checkEmail = (rule: any, value: any, callback: any) => {
  const reg =
    /^[A-Za-z\d]+([-_.][A-Za-z\d]+)*@([A-Za-z\d]+[-_.])+[A-Za-z\d]{2,4}$/
  if (value && !reg.test(value)) {
    callback(new Error('请输入正确的邮箱'))
  } else {
    callback()
  }
}

/**
 * 只能输入中文
 * @param {*} rule
 * @param {*} value
 * @param {*} callback
 */
export const checkChinese = (
  rule: ValidateFormRule,
  value: any,
  callback: any,
) => {
  // 必填校验
  if (rule.required && isEmpty(value)) {
    callback(new Error(rule.rMessage))
    return
  }

  // 非必填校验
  if (!rule.required && isEmpty(value)) {
    callback()
    return
  }

  const reg = /^[\u4E00-\u9FA5]+$/
  if (value && !reg.test(value)) {
    callback(new Error('只能输入汉字'))
  } else if (value && reg.test(value)) {
    if (
      value.toString().length < rule.min ||
      value.toString().length > rule.max
    ) {
      callback(new Error(`${rule.min}~${rule.max}字符之间`))
    }
    callback()
  } else {
    callback()
  }
}

/**
 * 校验最小值-最大值
 * @param {*} rule
 * @param {*} value
 * @param {*} callback
 */
export const checkedMix = (rule: any, value: any, callback: any) => {
  const min = rule.form?.[rule.minField] ?? null
  const max = rule.form?.[rule.maxField] ?? null

  // 必填校验
  if (rule.required && isEmpty(min) && isEmpty(max)) {
    callback(new Error(rule.rMessage))
    return
  }

  // 非必填校验
  // if (!rule.required && !isEmpty(min) && !isEmpty(max)) {
  //   callback()
  //   return
  // }

  rule.ref?.clearValidate(rule.minField, () => null)
  rule.ref?.clearValidate(rule.maxField, () => null)
  if (!isEmpty(min) && isEmpty(max)) {
    callback()
  } else if (isEmpty(min) && !isEmpty(max)) {
    callback()
  } else if (!isEmpty(min) && !isEmpty(max) && +min > +max) {
    callback(new Error(rule.minAndMaxMsg || '最小值不能大于最大值!'))
  } else {
    callback()
  }
}

/**
 * 校验用户密码
 * @param {*} rule
 * @param {*} value
 * @param {*} callback
 */
export const checkConfirmPassword = (rule: any, value: any, callback: any) => {
  const newPassword = rule.form?.[rule.newField] ?? null
  const confirmPassword = rule.form?.[rule.confirmField] ?? null
  const reg = /^[(a-zA-Z0-9){1}]{6,20}$/

  if (!rule.form) {
    callback()
  }

  if (rule.field === 'newPassword') {
    if (!newPassword) {
      callback(new Error('请输入新密码!'))
    } else if (newPassword && !reg.test(value)) {
      callback(new Error('密码为6~20位的数字或英文字母!'))
    } else {
      callback()
    }
  } else {
    if (!confirmPassword) {
      callback(new Error('请输入确认密码!'))
    } else if (confirmPassword && !reg.test(value)) {
      callback(new Error('密码为6~20位的数字或英文字母!'))
    } else if (newPassword !== confirmPassword) {
      callback(new Error('两次输入的密码不一致,请重新输入新密码!'))
    } else {
      callback()
    }
  }
}

/**
 * 校验两个字段最小值不能大于最大值
 * @param {*} rule
 * @param {*} value
 * @param {*} callback
 */
export const checkedTwoMix = (rule: any, value: any, callback: any) => {
  const min = rule.form?.[rule.min] ?? ''
  const max = rule.form?.[rule.max] ?? ''

  rule.ref.clearValidate(rule.min, () => null)
  rule.ref.clearValidate(rule.max, () => null)
  if (min === '' && max === '' && rule.required === false) {
    callback()
  } else if (min !== '' && max !== '') {
    if (+min > +max) {
      callback(new Error('最小值不能大于最大值!'))
    } else {
      callback()
    }
  }
}

/**
 * @description: 检查value为数字并且最多携带2位小数
 * @param {any} rule
 * @param {any} value
 * @param {any} callback
 * @return {*}
 */
export const checkNumberWith2Point = (rule: any, value: any, callback: any) => {
  const reg2point = /^[0-9]+(.[0-9]{1,2})?$/ // 校验最多2位小数
  if (!reg2point.test(value)) {
    return callback(new Error('输入框内不能输入数字以外字符'))
  } else {
    callback()
  }
}
// 校验数组是否为空
export const arrEmptyCheck = (rule: any, value: any, callback: any) => {
  if (!value?.length) {
    return callback(new Error('请选择'))
  } else {
    callback()
  }
}

// 判断连续相同字符不能超过4次
export const checkContinueCharacter = (
  rule: any,
  value: any,
  callback: any,
) => {
  // 中文
  const reg1 = /([\u4E00-\u9FA5])(\1){3,}/g

  // 字母
  const reg2 = /([a-zA-Z])(\1){3,}/g

  // 数字
  const reg3 = /(\d)(\1){3,}/g

  // 特殊字符
  const reg4 =
    /[`~!@#_$%^&*()=|{}':;'\\\[\\\]<>/?~！@#￥……&*（）——|{}【】‘；：”“'。，、？]/

  if (reg1.test(value)) {
    return callback(new Error('连续相同字符不能超过4次'))
  } else if (reg2.test(value)) {
    return callback(new Error('连续相同字符不能超过4次'))
  } else if (reg3.test(value)) {
    return callback(new Error('连续相同字符不能超过4次'))
  } else if (reg4.test(value)) {
    return callback(new Error('标题不能输入特殊字符'))
  } else if (value.length > 30) {
    return callback(new Error('标题不能字数不能超过30个'))
  } else {
    callback()
  }
}
