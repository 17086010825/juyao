import { string } from 'vue-types'
/*
 * @Description: 基础配置 hook
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-01-17 16:29:31
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-27 12:55:25
 * @FilePath: \juyao-platform\src\views\backmanagement\config\base\types.ts
 */
export interface TableRow {
  id: string
  version: number
}

export interface BaseConfigSearch {
  current: number
  size: number
  // 模块
  module: number
  // 关键字
  content: string
}

export interface DetailList {
  roleId: string
  publicMax: number
  privateMax: number
}

export interface SecondAssetsConfigForm {
  checkList: number[]
  isPublic: number
  isPrivate: number
  detailList: DetailList[]
}

export interface SecondAuditConfigForm {
  // 新增房源开启审核
  isAddHouse: boolean
  // 开盘开启审核
  isOpening: boolean
  // 淘宝开启审核
  isTaoBao: boolean
  // 变更无效开启审核
  isChange: boolean
  // 公转私开启审核
  isTransferPrivate: boolean
  // 钥匙人开启审核
  isKeyMan: boolean
  // 房屋图片人变更申请开启审核
  isPictureUser: boolean
  // 户型图片人变更申请开启审核
  isFloorUser: boolean
  // VR拍摄人变更申请开启审核
  isVRUser: boolean
  // 新装房开启审核
  newRoom: boolean
  // 独家人开启审核
  exclusivePerson: boolean
  // 修改业主电话开启审核
  modifyOwnerPhone: boolean
}

export interface SecondBargainConfigForm {
  // 开启议价功能
  isOpen: boolean
  // 开启降价房通知
  isReducedPriceHouse: boolean
  // 开启下调议价
  isOpenDown: boolean
  // 设置最低议价百分比
  downPercentageMin: number
  // 开启上调议价
  isOpenUp: boolean
  // 设置最高议价百分比
  upPercentageMin: number
  // 议价人可不受限制上调、下调底价及售价
  isDickerNoRestrict: boolean
  // 维护人可不受限制上调、下调底价及售价
  isUploaderNoRestrict: boolean
  // 封盘人可不受限制上调、下调底价及售价
  isSealerNoRestrict: boolean
}

export interface GuestPartnersForm {
  // 最大业绩比例
  proportionMax: number
}

export interface SecondHouseEntryFailedForm {
  // 每日允许房源录入失败最多次数
  num: number
}
export interface SecondHouseReviewedForm {
  // 待审核房源允许他人通话及查看座栋 0否1是
  isOpen: 0 | 1
}
export interface SecondHouseImagePosition {
  // 房屋图片定位配置 0否1是
  flagPosition: 0 | 1
}
export interface SecondHouseFollowForm {
  // 通话跟进算有效跟进 0否1是
  isCallValid: 0 | 1
  // 手动跟进算有效跟进 0否1是
  isManualValid: 0 | 1
  // 通话强制跟进 0否1是
  isCallForceFollow: 0 | 1
  // 查看业主实号强制跟进 0否1是
  isSeeNumberForceFollow: 0 | 1
  // 查看座栋强制跟进 0否1是
  isSeeBlockForceFollow: 0 | 1
}
export interface SecondTaobaoForm {
  detailList: {
    roleId: string
    roleName: string
    max: number
  }[]
}

export interface SecondSeeForm {
  blockConfigs: {
    roleId: string
    roleName: string
    max: number
  }[]
}

export interface SecondCallForm {
  callConfigs: {
    roleId: string
    roleName: string
    max: number
  }[]
  upholdMax: number
  taoBaoMax: number
  postponeMax: number
  meSaleMax: number
}
export interface BackgroundManagePrecisionForm {
  storeNum: number
}
export interface SecondSealingForm {
  sealRoleConfigs: {
    roleId: string
    roleName: string
    max: number
  }[]
  isCallAndSeeBlock: 0 | 1
  isEdit: 0 | 1
  isDepositAmount: 0 | 1
  depositAmount: number
  sealExpireDayMax: number
}
export interface SecondHouseRevokeForm {
  days: number
}
export interface SecondHouseTopForm {
  topRoleConfigs: {
    roleId: string
    roleName: string
    num: number
    days: number
  }[]
}
export interface SecondHouseFlashTimeForm {
  isOpenLimit: 0 | 1
  isOpenFlash: 0 | 1
}
export interface GuestTaobaoPondForm {
  downTaoBaoPublic: {
    isSelfNoUpholdInTaoBao: 0 | 1
    isAllStaffNoUpholdInTaoBao: 0 | 1
    downDepartDays: number
    remindDownDeparDays: number
    downFamilyDays: number
    downRegionDays: number
    downCompanyDays: number
  }
  downTaoBaoPrivate: {
    isSelfNoUpholdInTaoBao: 0 | 1
    isAllStaffNoUpholdInTaoBao: 0 | 1
    downPublicDays: number
    remindDownPublicDays: number
    downDepartDays: number
    remindDownDeparDays: number
    remindDownDepartDays: number
    downFamilyDays: number
    downRegionDays: number
    downCompanyDays: number
  }
}

export interface SecondHouseTaobaoPondForm {
  // 本人or全员 不维护掉淘宝池
  isSelfOrAllInTaoBao: number
  // 掉落公盘天数
  downPublicDays: number
  // 公盘-提前提醒天数
  remindDownPublicDays: number
  // 掉落部门私池天数
  downDepartDays: number
  // 私池-提前提醒天数
  remindDownDepartDays: number
  // 掉落家族天数
  downFamilyDays: number
  // 掉落大区天数
  downRegionDays: number
  // 掉落公司天数
  downCompanyDays: number
}

export interface PureGuestTaobaoPondForm {
  // 长时间不维护是否掉落淘宝池
  inTaoBaoFlag: 0 | 1
  // 掉落部门私池天数
  inDepartmentDays: number
  // 提前提醒天数
  remindInAdvanceDays: number
  // 掉落家族天数
  inFamilyDays: number
  // 掉落大区天数
  inRegionDays: number
  // 掉落公司天数
  inCompanyDays: number
  // 淘宝池客源是否可以通话
  converseFlag: 0 | 1
  // 淘宝池客源是否可以查看真实电话
  seeRealPhoneNumberFlag: 0 | 1
  // 同一客源每天做多被通话(查看真实电话)次数
  numOfCalls: number
}

export interface GuestInvalidPondForm {
  // 掉落部门私池天数
  downDepartDays: number
  // 掉落家族天数
  downFamilyDays: number
  // 掉落大区天数
  downRegionDays: number
  // 掉落公司天数
  downCompanyDays: number
  // 淘宝池客源是否可以通话
  converseFlag: 0 | 1
  // 淘宝池客源是否可以查看真实电话
  seeRealPhoneNumberFlag: 0 | 1
  // 同一客源每天做多被通话(查看真实电话)次数
  numOfCalls: number
}
