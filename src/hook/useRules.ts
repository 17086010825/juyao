/*
 * @Description: 表单校验
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-02-20 09:21:40
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-20 18:59:56
 */
import * as api from '@/api/common'
import {
  checkChinese,
  checkChineseLetterNumberRule,
  checkIdCard,
  checkNumber,
  checkTel,
  checkTextLen,
  checkedMix,
  isEmpty,
  checkContinueCharacter,
  checkConfirmPassword,
} from '@/utils/form'

interface FormRule {
  required: boolean
  min?: number
  max?: number
  trigger?: 'blur' | 'change'
  message?: string
  minField?: string
  maxField?: string
  formRef?: any
  form?: any
  minAndMaxMsg?: string
  newField?: string
  confirmField?: string
}

const useRules = () => {
  /**
   * 规则：无任何限制的文本输入
   * @param {FormRule} requiredRule
   * @return {*}
   */
  const textRule = (requiredRule: FormRule) => {
    return [
      {
        required: requiredRule.required || false,
        message: requiredRule.message || '请选择',
        trigger: requiredRule.trigger || 'blur',
      },
    ]
  }

  /**
   * 规则：单选框
   * @param {FormRule} requiredRule
   * @return {*}
   */
  const radioRule = (requiredRule: FormRule) => {
    return [
      {
        required: requiredRule.required || false,
        message: requiredRule.message || '请选择',
        trigger: requiredRule.trigger || 'blur',
      },
    ]
  }

  /**
   * 规则：下拉框
   *
   * @param {FormRule} requiredRule
   * @return {*}
   */
  const selectRule = (requiredRule: FormRule) => {
    return [
      {
        required: requiredRule.required || false,
        message: requiredRule.message || '请选择',
        trigger: 'change',
      },
    ]
  }

  /**
   * 规则：数字校验
   * @param {FormRule} requiredRule
   * @return {*}
   */
  const numberRule = (requiredRule: FormRule) => {
    return [
      {
        required: requiredRule.required || false,
        rMessage: requiredRule.message || '请输入',
        trigger: requiredRule.trigger || 'blur',
        min: requiredRule.min || 0,
        max: requiredRule.max || 999999999,
        validator: checkNumber,
      },
      {
        validator: checkNumber,
        trigger: 'change',
      },
    ]
  }

  /**
   * 规则：校验文本字数
   * @param {FormRule} requiredRule
   * @return {*}
   */
  const textLenRule = (requiredRule: FormRule) => {
    const minLen = requiredRule.required
      ? requiredRule.min || 1
      : requiredRule.min || 0
    const maxLen = requiredRule?.max || 9999999
    return [
      {
        required: requiredRule.required || false,
        min: minLen,
        max: maxLen,
        trigger: requiredRule.trigger || 'change',
        rMessage: requiredRule.message || '请输入',
        validator: checkTextLen,
      },
      {
        validator: checkTextLen,
        trigger: 'change',
      },
    ]
  }

  /**
   * 规则：身份证规则
   * @param {FormRule} requiredRule
   * @return {*}
   */
  const idCardRule = (requiredRule: FormRule) => {
    return [
      {
        required: requiredRule.required || false,
        rMessage: requiredRule.message || '请输入身份证号',
        trigger: requiredRule.trigger || 'change',
        validator: checkIdCard,
      },
      {
        validator: checkIdCard,
        trigger: 'change',
      },
    ]
  }

  /**
   * 规则：仅允许输入中文
   * @param {FormRule} requiredRule
   * @return {*}
   */
  const chineseRule = (requiredRule: FormRule) => {
    return [
      {
        required: requiredRule.required || false,
        rMessage: requiredRule.message || '请输入',
        trigger: requiredRule.trigger || 'blur',
        min: requiredRule.min || 0,
        max: requiredRule.max || 9999999,
        validator: checkChinese,
      },
      {
        validator: checkChinese,
        trigger: 'change',
      },
    ]
  }

  /**
   * 规则：汉字字母数字
   * @param {FormRule} requiredRule
   * @return {*}
   */
  const chineseLetterNumberRule = (requiredRule: FormRule) => {
    return [
      {
        required: requiredRule.required || false,
        rMessage: requiredRule.message || '请输入',
        trigger: requiredRule.trigger || 'blur',
        min: requiredRule.min || 0,
        max: requiredRule.max || 9999999,
        validator: checkChineseLetterNumberRule,
      },
      {
        validator: checkChineseLetterNumberRule,
        trigger: 'change',
      },
    ]
  }

  /**
   * 规则：校验电话号
   * @param {FormRule} requiredRule
   * @return {*}
   */
  const telRule = (requiredRule: FormRule) => {
    return [
      {
        required: requiredRule.required || false,
        rMessage: requiredRule.message || '请输入电话',
        trigger: requiredRule.trigger || 'blur',
        validator: checkTel,
      },
      {
        validator: checkTel,
        trigger: 'change',
      },
    ]
  }

  /**
   * 规则：校验类似价格、面积的最小和最大值
   * @param {FormRule} requiredRule
   * @return {*}
   */
  const mixRule = (requiredRule: FormRule) => {
    return [
      {
        required: requiredRule.required || false,
        rMessage: requiredRule.message || '请输入',
        trigger: requiredRule.trigger || 'change',
        minField: requiredRule.minField,
        maxField: requiredRule.maxField,
        ref: requiredRule.formRef,
        form: requiredRule.form,
        minAndMaxMsg: requiredRule.minAndMaxMsg,
        validator: checkedMix,
      },
      {
        validator: checkedMix,
        trigger: 'change',
      },
    ]
  }

  /**
   * 规则：校验类似价格、面积的最小和最大值
   * @param {FormRule} requiredRule
   * @return {*}
   */
  const confirmPasswordRule = (requiredRule: FormRule) => {
    return [
      {
        required: requiredRule.required || false,
        rMessage: requiredRule.message || '请输入',
        trigger: requiredRule.trigger || 'change',
        newField: requiredRule.newField,
        confirmField: requiredRule.confirmField,
        ref: requiredRule.formRef,
        form: requiredRule.form,
        minAndMaxMsg: requiredRule.minAndMaxMsg,
        validator: checkConfirmPassword,
      },
      {
        validator: checkConfirmPassword,
        trigger: 'change',
      },
    ]
  }

  /**
   * 规则：校验房源模板标题
   * @param {FormRule} requiredRule
   * @return {*}
   */
  const houseTemplateTitle = (requiredRule: FormRule) => {
    return [
      {
        required: requiredRule.required || false,
        rMessage: requiredRule.message || '请输入',
        trigger: requiredRule.trigger || 'blur',
        validator: checkContinueCharacter,
      },
      {
        validator: checkContinueCharacter,
        trigger: 'change',
      },
    ]
  }

  return {
    textRule,
    radioRule,
    selectRule,
    idCardRule,
    chineseRule,
    telRule,
    numberRule,
    textLenRule,
    mixRule,
    chineseLetterNumberRule,
    houseTemplateTitle,
    confirmPasswordRule,
  }
}
export default useRules
