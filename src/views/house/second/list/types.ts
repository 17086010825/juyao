import { AnyARecord } from 'dns'
/*
 * @Description: 二手房源列表
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-02-02 18:24:16
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-15 10:18:41
 */
export interface TableRow {
  id: string
  version: number
}

/**
 * 全部Tab 检索条件
 * @export
 * @interface TabAllSearch
 */
export interface TabAllSearch {
  current: number
  size: number
  // 区域
  area: string[]
  // 大区
  regionCodes: string[]
  // 商圈
  areaCodes: string[]
  // 小区
  villageCodes: string[]
  // 小区名称
  villageName: string
  // 座栋号
  tungName: string
  // 单元号
  unitName: string
  // 房号
  houseName: string
  // 房源编号
  codeDeal: string
  // 角色房源-类型
  peopleType: number
  // 角色房源-人员
  peopleUserId: string
  // 角色房源-人员(格式化用)
  peopleUserIds: string[]
  // 户室
  numBedroomTypes: number[]
  // 售价区间-总价
  priceSellType: number
  priceSellSectionVO: SearchMixType
  PRICE_SELL_TYPE: string
  // 面积区间
  buildAreaType: number
  buildAreaSectionVO: SearchMixType
  BUILD_SELL_TYPE: string
  // 楼层区间
  floorType: number
  floor: SearchMixType
  FLOOR_TYPE: string
  // 房屋用途
  purpose: number
  // 房屋类型
  houseTypes: number[]
  // 单价区间
  priceAverageType: number
  priceAverageSectionVO: SearchMixType
  PRICE_AVERAGE_TYPE: string
  // 卫生间数
  numRestRoomTypes: number[]
  // 朝向选择
  directionTypes: number[]
  // 装修状况
  fitUpTypes: number[]
  // 建筑年代
  buildYearType: number
  // 录入日期
  enteringTimeList: string[]
  // 房源税费
  housingTaxation: number
  // 把山临街
  situationTypes: number[]
  // 产权年限
  ownershipYears: number
  // 标签特色
  houseTagTypes: number[]
  // 备注筛选
  remark: string
  // 房源状态
  houseStateTypes: number[]
  // 审核状态
  checkStateTypes: number[]
}
export interface TabEnableSearch {
  current: number
  size: number
  // 区域
  area: string[]
  // 大区
  regionCodes: string[]
  // 商圈
  areaCodes: string[]
  // 小区
  villageCodes: string[]
  // 小区名称
  villageName: string
  // 座栋号
  tungName: string
  // 单元号
  unitName: string
  // 房号
  houseName: string
  // 房源编号
  codeDeal: string
  // 角色房源-类型
  peopleType: number
  // 角色房源-人员
  peopleUserId: string
  // 角色房源-人员(格式化用)
  peopleUserIds: string[]
  // 户室
  numBedroomTypes: number[]
  // 售价区间-总价
  priceSellType: number
  priceSellSectionVO: SearchMixType
  PRICE_SELL_TYPE: string
  // 面积区间
  buildAreaType: number
  buildAreaSectionVO: SearchMixType
  BUILD_SELL_TYPE: string
  // 楼层区间
  floorType: number
  floor: SearchMixType
  FLOOR_TYPE: string
  // 房屋用途
  purpose: number
  // 房屋类型
  houseTypes: number[]
  // 单价区间
  priceAverageType: number
  priceAverageSectionVO: SearchMixType
  PRICE_AVERAGE_TYPE: string
  // 卫生间数
  numRestRoomTypes: number[]
  // 朝向选择
  directionTypes: number[]
  // 装修状况
  fitUpTypes: number[]
  // 建筑年代
  buildYearType: number
  // 录入日期
  enteringTimeList: string[]
  // 房源税费
  housingTaxation: number
  // 把山临街
  situationTypes: number[]
  // 产权年限
  ownershipYears: number
  // 标签特色
  houseTagTypes: number[]
  // 备注筛选
  remark: string
  // 房源状态
  houseStateTypes: number[]
  // 审核状态
  checkStateTypes: number[]
  // 维护状态
  flagStatus: string
  // 本人维护
  flagMy: boolean
  // 本店维护
  flagShop: boolean
}

export interface TabTaoSearch {
  current: number
  size: number
  // 区域
  area: string[]
  // 大区
  regionCodes: string[]
  // 商圈
  areaCodes: string[]
  // 小区
  villageCodes: string[]
  // 小区名称
  villageName: string
  // 座栋号
  tungName: string
  // 单元号
  unitName: string
  // 房号
  houseName: string
  // 房源编号
  codeDeal: string
  // 角色房源-类型
  peopleType: number
  // 角色房源-人员
  peopleUserId: string
  // 角色房源-人员(格式化用)
  peopleUserIds: string[]
  // 户室
  numBedroomTypes: number[]
  // 售价区间-总价
  priceSellType: number
  priceSellSectionVO: SearchMixType
  PRICE_SELL_TYPE: string
  // 面积区间
  buildAreaType: number
  buildAreaSectionVO: SearchMixType
  BUILD_SELL_TYPE: string
  // 楼层区间
  floorType: number
  floor: SearchMixType
  FLOOR_TYPE: string

  // 房屋用途
  purpose: number
  // 房屋类型
  houseTypes: number[]
  // 单价区间
  priceAverageType: number
  priceAverageSectionVO: SearchMixType
  PRICE_AVERAGE_TYPE: string
  // 卫生间数
  numRestRoomTypes: number[]
  // 朝向选择
  directionTypes: number[]
  // 装修状况
  fitUpTypes: number[]
  // 建筑年代
  buildYearType: number
  // 录入日期
  enteringTimeList: string[]
  // 房源税费
  housingTaxation: number
  // 把山临街
  situationTypes: number[]
  // 产权年限
  ownershipYears: number
  // 标签特色
  houseTagTypes: number[]
  // 备注筛选
  remark: string
  // 房源状态
  houseStateTypes: number[]
  // 审核状态
  checkStateTypes: number[]
}

export interface TabInvalidSearch {
  current: number
  size: number
  // 区域
  area: string[]
  // 大区
  regionCodes: string[]
  // 商圈
  areaCodes: string[]
  // 小区
  villageCodes: string[]
  // 小区名称
  villageName: string
  // 座栋号
  tungName: string
  // 单元号
  unitName: string
  // 房号
  houseName: string
  // 房源编号
  codeDeal: string
  // 角色房源-类型
  peopleType: number
  // 角色房源-人员
  peopleUserId: string
  // 角色房源-人员(格式化用)
  peopleUserIds: string[]
  // 户室
  numBedroomTypes: number[]
  // 售价区间-总价
  priceSellType: number
  priceSellSectionVO: SearchMixType
  PRICE_SELL_TYPE: string
  // 面积区间
  buildAreaType: number
  buildAreaSectionVO: SearchMixType
  BUILD_SELL_TYPE: string
  // 楼层区间
  floorType: number
  floor: SearchMixType
  FLOOR_TYPE: string
  // 房屋用途
  purpose: number
  // 房屋类型
  houseTypes: number[]
  // 单价区间
  priceAverageType: number
  priceAverageSectionVO: SearchMixType
  PRICE_AVERAGE_TYPE: string
  // 卫生间数
  numRestRoomTypes: number[]
  // 朝向选择
  directionTypes: number[]
  // 装修状况
  fitUpTypes: number[]
  // 建筑年代
  buildYearType: number
  // 录入日期
  enteringTimeList: string[]
  // 房源税费
  housingTaxation: number
  // 把山临街
  situationTypes: number[]
  // 产权年限
  ownershipYears: number
  // 标签特色
  houseTagTypes: number[]
  // 备注筛选
  remark: string
  // 房源状态
  houseStateTypes: number[]
  // 审核状态
  checkStateTypes: number[]
}

export interface SearchMixType {
  min: string
  max: string
}

export interface HouseTypeEnum {
  type: string
  purpose: number
}

export interface TransferListSearch {
  current: number
  size: number
  // 区域
  area: string[]
  // 大区
  regionCodes: string[]
  // 商圈
  areaCodes: string[]
  // 小区
  villageCodes: string[]
  // 小区名称
  villageName: string
  // 座栋号
  tungName: string
  // 单元号
  unitName: string
  // 房号
  houseName: string
  // 房源编号
  codeDeal: string
  // 角色房源-类型
  peopleType: number
  // 角色房源-人员
  peopleUserId: string
  // 角色房源-人员(格式化用)
  peopleUserIds: string[]
}

export interface TransferPeopleForm {
  // 转移房源id集合
  secondIds: string[]
  // 房源接收人id
  receiveUserId: string
  receiveUserIds: string[]
}

export interface ContactsType {
  isDisabled?: boolean
  starTel?: string
  key: number
  ownerRelation: number
  contactTel: string
}
