/*
 * @Description: 公共枚举
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-09-30 13:29:58
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-25 20:53:28
 */
/**
 * 根据枚举名称获取枚举内容
 */
import * as api from '@/api/common'
import { financeCheckStatusEnum } from '@/api/common'

const useEnum = () => {
  const enumMap = ref<EnumType>({})

  /**
   * 初始化列表配置项
   */
  const initEnum = async () => {
    const res: any = await api.commonEnum()
    const list = res.data || []
    list.forEach((v) => {
      if (!enumMap.value[v.code]) {
        enumMap.value[v.code] = v.enums || []
      }
    })
  }

  // 根据枚举code获取枚举对应label
  const getEnumName = (enumName: string, code: number) => {
    if (!enumName || code === null || !enumMap?.value) {
      return ''
    }
    const find = enumMap.value[`${enumName}`]?.find((v) => v.code === code)
    return find?.label ?? ''
  }

  // 获取角色枚举
  const initRoleEnum = async () => {
    const res: any = await api.commonRoleEnums()
    enumMap.value['RoleEnum'] = (res.data || []).map((v) => ({
      label: v.roleName,
      code: v.id,
    }))
  }

  // 数据权限枚举
  const initPermEnum = async () => {
    const res: any = await api.commonPermEnums()
    enumMap.value['PermEnum'] = (res.data || []).map((v) => ({
      label: v.permName,
      code: v.id,
    }))
  }

  // 职务类型枚举
  const initJobEnum = async () => {
    const res: any = await api.commonJobEnums()
    enumMap.value['JobEnum'] = (res.data || []).map((v) => ({
      label: v.jobName,
      code: v.id,
    }))
  }

  // 银行卡枚举（银行和银行卡）
  const initBankEnum = async () => {
    const res: any = await api.commonBankInfoEnums()
    enumMap.value['BankEnum'] = (res.data || []).map((v) => ({
      label: v.bankMsg,
      code: v.id,
      cardCode: v.cardCode,
      cardNum: v.cardNum,
      bankMsg: v.bankMsg,
    }))
  }

  // 客源房屋类型枚举
  const initCustomerEnum = async () => {
    const res: any = await api.commonCustomerEnum()
    const data = res.data || {}
    if (Object.keys(data)?.length > 0) {
      Object.keys(data).forEach((item) => {
        enumMap.value[`${item}Enum`] = data[item]
      })
    }
  }
  const initFinanceCheckStatusEnum = async () => {
    const res: any = await api.financeCheckStatusEnum()
    enumMap.value['FinanceCheckStatusEnum'] = res.data || []
  }

  return {
    enumMap,
    initEnum,
    initPermEnum,
    initRoleEnum,
    initJobEnum,
    initBankEnum,
    initCustomerEnum,
    getEnumName,
    initFinanceCheckStatusEnum,
  }
}
export default useEnum
