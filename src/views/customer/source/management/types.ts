import { number } from 'echarts'
/*
 * @Description:
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-10-31 11:17:22
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-16 10:05:09
 */
// 需求类型  1:买新房 2:买二手 3:租房 4:金融 5:装修
export type NeedType = 1 | 2 | 3 | 4 | 5
export type DemandType = 1 | 2 | 3 | 4 | 5

export type SearchType =
  | 'tabAll'
  | 'tabSecond'
  | 'tabNew'
  | 'tabRent'
  | 'tabFinancial'
  | 'tabTraded'
  | 'tabFitment'
  | 'tabInvalid'
  | 'tabTao'

export type OpenCustomerDialogType = 'add-customer' | 'add-demand' | 'edit-customer' | 'edit-demand'

export type AllocationDialogType = 'single' | 'batch'

// export type WriteFollowDialogType = 1 | 2 | 3 | 4 | 5

export interface TableRow {
  id: string
  guestId: string
  version: number
}

export interface OpenCustomerDialog {
  id?: string
  needType?: NeedType
  type: OpenCustomerDialogType
}

export interface TelListType {
  key: number
  guestRelationType: number
  guestTel: string
}
export interface BaseCustomerForm {
  id: string
  guestName: string
  guestSex: number
  guestSource: number
  guestQual: number
  guestHaveHouse: number
  demandType: number
  purpose: number
  guestTelList: TelListType[]
  guestAge: string
  guestMaritalStatus: number
  guestNation: number
  guestIdCard: string
  remark: string
  // version: number
}

export interface NewHouseFormState extends BaseCustomerForm {
  demandLevel: number
  isUrgent: number
  direction: number
  purpose: number
  priceMin: string
  priceMax: string
  areaMin: string
  areaMax: string
  roomMin: string
  roomMax: string
  orientation: string
  floorMin: string
  floorMax: string
  decorateType: number[]
  demandProperty: number
  flagExist: number
  payType: number
  beginPayMin: string
  beginPayMax: string
  monthPayMin: string
  monthPayMax: string
  remark: string
  version: number
}

export interface AddSecondHouseOneForm extends BaseCustomerForm {
  YY: number
  SFJQ: number
  MD: number
  YT: number
  ZDJW: string
  ZGJW: string
  ZXMJ: string
  ZDMJ: string
  ZXJS: string
  ZDJS: string
  CX: number
  ZXLC: string
  ZDLC: string
  ZX: number
  CQNX: number
  ZXFL: string
  ZDFL: string
  FKFS: number
  ZXSF: string
  ZDSF: string
  ZXYG: string
  ZDYG: string
  remarks: string
  version: number
}

export interface SecondHouseFormState extends BaseCustomerForm {
  YY: number
  SFJQ: number
  MD: number
  YT: number
  ZDJW: string
  ZGJW: string
  ZXMJ: string
  ZDMJ: string
  ZXJS: string
  ZDJS: string
  CX: number
  ZXLC: string
  ZDLC: string
  ZX: number
  CQNX: number
  ZXFL: string
  ZDFL: string
  FKFS: number
  ZXSF: string
  ZDSF: string
  ZXYG: string
  ZDYG: string
  remarks: string
}

export interface RentHouseFormState extends BaseCustomerForm {
  YY: number
  SFJQ: number
  FKZQ: number[]
  YT: number
  ZDJW: string
  ZGJW: string
  ZXMJ: string
  ZGMJ: string
  ZXJS: string
  ZDJS: string
  QY: string
  PT: number[]
  CX: number[]
  ZXLC: string
  ZDLC: string
  remarks: string
  version: number
}

export interface FinancialFormState extends BaseCustomerForm {
  YY: number
  SFJQ: number
  DKJE: string
  DKQX: number[]
  DKLX: number[]
  KHZC: string
  KHFZ: string
  KHZX: string
  remarks: string
}

export interface FitmentFormState extends BaseCustomerForm {
  YY: number
  SFJQ: number
  ZXYS: string
  ZDYS: string
  ZXMJ: string
  ZDMJ: string
  FG: number[]
  QY: number[]
  XXDZ: string
  remarks: string
}

export interface SearchMixType {
  min: string
  max: string
}

export interface TabAllSearch {
  current: number
  size: number
  sort: string
  // 客户意愿
  demandLevelList: number[]
  // 标签
  demandLabelList: number[]
  // 维护情况
  maintainDays: number
  // 客源信息
  guestInfo: string
  // 委托时间
  createTimeList: string[]
  // 心里价位
  priceCode: number
  priceMix: SearchMixType
  XLJW: string
  // 建筑面积
  areaCode: number
  areaMix: SearchMixType
  JZMJ: string
  // 意向居室
  roomList: number[]
  // 最近带看
  lookTimeList: string[]
  // 维护人
  createByList: string[]
  // 维护人ids
  createByLists: string[]
}

export interface TabSecondSearch {
  current: number
  size: number
  sort: string
  // 客户意愿
  demandLevelList: number[]
  // 标签
  demandLabelList: number[]
  // 维护情况
  maintainDays: number
  // 客源信息
  guestInfo: string
  // 委托时间
  createTimeList: string[]
  // 心里价位
  priceCode: number
  priceMix: SearchMixType
  XLJW: string
  // 建筑面积
  areaCode: number
  areaMix: SearchMixType
  JZMJ: string
  // 意向居室
  roomList: number[]
  // 最近带看
  lookTimeList: string[]
  // 维护人
  createByList: string[]
  // 维护人ids
  createByLists: string[]
}

export interface TabRentSearch {
  current: number
  size: number
  sort: null
  // 客户意愿
  demandLevelList: number[]
  // 标签
  demandLabelList: number[]
  // 维护情况
  maintainDays: number
  // 客源信息
  guestInfo: string
  // 委托时间
  createTimeList: string[]
  // 心里价位
  priceCode: number
  priceMix: SearchMixType
  XLJW: string
  // 建筑面积
  areaCode: number
  areaMix: SearchMixType
  JZMJ: string
  // 意向居室
  roomList: number[]
  // 最近带看
  lookTimeList: string[]
  // 维护人
  createByList: string[]
  // 维护人ids
  createByLists: string[]
}

export interface TabNewSearch {
  current: number
  size: number
  sort: string
  // 客户意愿
  demandLevelList: number[]
  // 标签
  demandLabelList: number[]
  // 维护情况
  maintainDays: number
  // 客源信息
  guestInfo: string
  // 委托时间
  createTimeList: string[]
  // 心里价位
  priceCode: number
  priceMix: SearchMixType
  XLJW: string
  // 建筑面积
  areaCode: number
  areaMix: SearchMixType
  JZMJ: string
  // 意向居室
  roomList: number[]
  // 最近带看
  lookTimeList: string[]
  // 维护人
  createByList: string[]
  // 维护人ids
  createByLists: string[]
}

export interface TabFinancialSearch {
  current: number
  size: number
  sort: null
  // 客户意愿
  demandLevelList: number[]
  // 标签
  demandLabelList: number[]
  // 维护情况
  maintainDays: number
  // 客源信息
  guestInfo: string
  // 维护人
  createByList: string[]
  // 维护人ids
  createByLists: string[]
  // 贷款金额
  financeLoanPriceCode: number
  financeLoanPriceMix: SearchMixType
  DKJE: string
  // 贷款期限
  financeLoanTerm: number[]
  // 贷款类型
  financeLoanType: number[]
  // 委托时间
  createTimeList: string[]
}

export interface TabFitmentSearch {
  current: number
  size: number
  // 客户意愿
  demandLevelList: number[]
  // 标签
  demandLabelList: number[]
  // 维护情况
  maintainDays: number
  // 客源信息
  guestInfo: string
  // 维护人
  createByList: string[]
  // 维护人ids
  createByLists: string[]
  // 预算
  decoratePriceCode: number
  decoratePriceMix: SearchMixType
  YS: string
  // 建筑面积
  areaCode: number
  areaMix: SearchMixType
  JZMJ: string
  // 委托时间
  createTimeList: string[]
}

export interface TabTradedSearch {
  current: number
  size: number
  sort: string
  // 客源信息
  guestInfo: string
  // 标签
  demandLabelList: number[]
  // 成交时间
  dealTimeList: []
  // 维护人
  createByList: string[]
  // 维护人ids
  createByLists: string[]
  // 维护人部门
  createDeptIdList: string[]
  // 维护人部门
  createDeptIdLists: string[]
  // 建筑面积
  areaCode: number
  areaMix: SearchMixType
  JZMJ: string
  // 心里价位
  priceCode: number
  priceMix: SearchMixType
  XLJW: string
  // 意向居室
  roomList: number[]
  // 委托时间
  createTimeList: string[]
}

// TODO:del
export interface TabCommonSearch {
  current: number
  size: number
  // 客户意愿
  KHYY: number[]
  // 标签
  BQ: number[]
  // 维护情况
  WHQK: number[]
  // 客源信息
  KYXX: string
  // 委托时间
  WTSJ: string[]
  // 心里价位
  XLJWCode: number
  XLJWMix: SearchMixType
  XLJW: string
  // 建筑面积
  JZMJCode: number
  JZMJMix: SearchMixType
  JZMJ: string
  // 意向居室
  YXJS: number[]
  // 最近带看
  ZJDK: string[]
  // 维护人
  WHR: string[]
  // 维护人ids
  WHRS: string[]
}
export interface TabInvalidSearch {
  current: number
  size: number
  sort: null
  // 需求类型
  demandType: number[]
  // 原维护人
  firstBrokerId: string[]
  // 原维护人ids
  firstBrokerIds: string[]
  // 无效原因
  inPondInvalidType: number
  // 进池时间
  inPondTime: string[]
  // 客源信息
  guestInfo: string
  // 无效池级别
  deptId: string
  deptIds: string[]
  // 公池或私池
  isPrivate: number
}
export interface TabTaoSearch {
  current: number
  size: number
  sort: string
  // 需求类型
  demandType: number[]
  // 原维护人
  firstBrokerId: string[]
  // 原维护人ids
  firstBrokerIds: string[]
  // 掉池原因
  inPondTaobaoType: number
  // 进池时间
  inPondTime: string[]
  // 客源信息
  guestInfo: string
  // 淘宝池级别
  deptId: string
  deptIds: string[]
  // 公池或私池
  isPrivate: number
}

export interface TabInvalidTableRow {
  id: string
  guestId: string
  version: number
}

export interface TabTaoTableRow {
  id: string
  guestId: string
  version: number
}

export interface AllocationDialog {
  type: AllocationDialogType
  row?: TabInvalidTableRow
}

export interface AllocationDialogForm {
  id: string
  ids: string[]
  brokerId: string
  brokerIds: string[]
  version: 0
}

export interface AllocationDialogSubmit {
  type: AllocationDialogType
  form: AllocationDialogForm
}

export interface NewMatchSearch {
  current: number
  size: number
  sort: string
  // 特色
  featureList: number[]
  // 单价
  priceType: number
  priceSectionVO: SearchMixType
  PRICE_TYPE: string
  // 总价
  totalPriceType: number
  totalPriceSectionVO: SearchMixType
  TOTAL_PRICE_TYPE: string
  // 区域
  expectAreaCodes: string[]
  // 面积
  areaType: number
  areaSectionVO: SearchMixType
  AREA_TYPE: string
  // 居室
  roomCodes: number[]
  // 用途
  purposeList: number[]
  // 装修
  renovations: number[]
  // 房态
  flagExist: number
  // 开盘时间
  openDateList: string[]
  // 交房日期
  deliveryTimeList: string[]
  // 楼盘名称
  villageName: string
}

export interface ReportCustomer {
  key: number
  watcherRelationType: number
  watcherName: string
  watcherSex: number
  watcherTel: string
  watcherIdCard: string
  version: number
}

export interface ReportHouseList {
  id: string
  url: string
  title: string
  room: string
  areaMin: string
  areaMax: string
  // address: string
  priceMin: string
  priceMax: string
  // JS: '2/3/4/6+室',
  // JMMin: '90',
  // JMMax: '100',
  // QY: '长春市-二道区-阳光华尔街去B区',
  // DJMin: '9280',
  // DJMax: '12900',
}

export interface ReportForm {
  demandId: string
  houseIdList: string[]
  houseList: ReportHouseList[]
  watcherList: ReportCustomer[]
}

export interface BuildingSearch {
  current: number
  size: number
  // 区域
  regionAndAreaCodes: string[]
  // 楼盘名称
  villageName: string
  // 单价
  priceType: number
  priceSectionVO: SearchMixType
  PRICE_TYPE: string
  // 面积
  areaType: number
  areaSectionVO: SearchMixType
  AREA_TYPE: string
  // 居室
  roomCodes: number[]
  // 开盘时间
  openDateList: string[]
  // 交房日期
  deliveryTimeList: string[]
}

export interface OpenNewHouseRecordDialog {
  id: string
}

export interface WriteFollowForm {
  guestId: string
  demandId: string
  followTime: string
  followType: number
  followStageType: number
  followRemark: string
}

export interface OpenWriteFollowDialog {
  id: string
  type: NeedType
}

export interface PartnerDialogForm {
  guestId: string
  achievementRatio: string
  receiverType: number
  checkedReceiverIds: string[]
  receiverIds: string[]
  remark: string
  version: number
}

export interface UpdatePartnerForm {
  id: string
  achievementRatio: string
  remark: string
  version: number
}

export interface TransferFinancialDialogForm {
  guestId: string
  receiverId: string
  receiverIds: string[]
}

export interface TransferFitmentDialogForm {
  guestId: string
  receiverId: string
  receiverIds: string[]
}

export interface TransferCustomerDialogForm {
  receiverId: string
  receiverIds: string[]
  guestList: string[]
}

export interface ApplyInvalidDialogForm {
  guestId: string
  version: number
  invalidType: number
  invalidRemark: string
}

export interface RelatedPeople {
  type: number
  userId: string
}

export interface SecondMatchSearch {
  current: number
  size: number
  sort: string
  // 区域
  area: string[]
  regionCodes: string[]
  areaCodes: string[]
  villageCodes: string[]
  // 居室
  numBedroomTypes: number[]
  // 面积
  buildAreaType: number
  buildAreaSectionVO: SearchMixType
  BUILD_SELL_TYPE: string
  // 售价区间-总价
  priceSellType: number
  priceSellSectionVO: SearchMixType
  PRICE_SELL_TYPE: string
  // 楼层选择
  floorType: number
  floor: SearchMixType
  FLOOR_TYPE: string
  // 角色房源-类型
  peopleType: 1
  // 角色房源-人员
  peopleUserId: null
  // 角色房源-人员(格式化用)
  peopleUserIds: []
  // 小区名称
  villageName: null
  // 房源编号
  codeDeal: null
  // 用途
  purpose: number
  // 朝向
  directionTypes: number[]
  // 装修
  fitUpTypes: number[]
  // 建筑年代
  buildYearType: number
  // 把山临街
  situationTypes: number[]
  // 特色
  houseTagTypes: number[]
}

export interface FeatureType {
  code: number
  label: string
}

export interface FeatureDataType {
  allList: FeatureType[]
  residenceList: FeatureType[]
  villaList: FeatureType[]
  apartmentList: FeatureType[]
  shopsList: FeatureType[]
  officeList: FeatureType[]
  parkingList: FeatureType[]
}

export interface SecondWriteBookedForm {
  guestId: string
  demandId: string
  houseId: string
  reservationTime: string
  // 版本号
  version: number
}

export interface RentWriteBookedForm {
  guestId: string
  demandId: string
  houseId: string
  reservationTime: string
  // 版本号
  version: number
}

export interface RentWriteBookedForm {
  guestId: string
  demandId: string
  houseId: string
  reservationTime: string
}

export interface RelatedPeopleType {
  type: number
  userId: string
}

export interface CheckSecondHouseSearch {
  current: number
  size: number
  // 区域
  area: string[]
  regionCodes: string[]
  areaCodes: string[]
  villageCodes: string[]
  // 总价
  priceSellType: number
  priceSellSectionVO: SearchMixType
  ZJ: string
  // 面积
  buildAreaType: number
  buildAreaSectionVO: SearchMixType
  MJ: string
  // 居室
  numBedroomTypes: string[]
  //楼层
  floorType: number
  // // 维护人
  // relatedPeopleIds: string[]
  // relatedPeople: RelatedPeople
  // 维护人
  relatedPeopleType: number
  relatedPeopleValue: string[]
  relatedPeople: RelatedPeopleType
  // 小区名称
  villageName: string
  // 房源编号
  codeDeal: string
}

export interface WriteBookedHouseCard {
  coverUrl: string
  title: string
  score: string
  roomType: string
  area: string
  address: string
  total: string
  average: string
}

export interface WriteTakeHouseCard {
  coverUrl: string
  title: string
  score: string
  roomType: string
  area: string
  address: string
  total: string
  average: string
}

export interface SecondWriteTakeForm {
  // 约看id
  id: string
  // 客源id
  guestId: string
  // 需求id
  demandId: string
  // 房源id
  houseId: string
  // 带看时间
  lookTime: string
  // 带看反馈
  lookRemark: string
  // 带看凭证
  lookUrl: string[]
  // lookUrls: string[]
  // 设备来源
  optSourceType: number
  // 版本号
  version: number
}

export interface RentWriteTakeForm {
  // 带看id
  id: string
  // 客源id
  guestId: string
  // 需求id
  demandId: string
  // 房源id
  houseId: string
  // 带看时间
  lookTime: string
  // 带看反馈
  lookRemark: string
  // 带看凭证
  lookUrl: string[]
  // lookUrls: string[]
  // 设备来源
  optSourceType: number
}

export interface RentMatchSearch {
  size: number
  current: number
  sort: string
  // 区域
  area: string[]
  regionCodes: string[]
  areaCodes: string[]
  villageCodes: string[]
  // 户室
  numBedroomTypes: number[]
  // 面积区间
  buildAreaType: number
  buildAreaSectionVO: SearchMixType
  BUILD_AREA_TYPE: string
  // 租金区间
  monthRentType: number
  monthRentSectionVO: SearchMixType
  MONTH_RENT_TYPE: string
  // 付款周期
  payPeriod: number[]
  // 角色房源-类型
  peopleType: number
  // 角色房源-人员
  peopleUserId: string
  // 角色房源-人员(格式化用)
  peopleUserIds: string[]
  // 小区名称
  villageName: string
  // 房源编号
  codeDeal: string
  // 房屋用途
  purpose: number
  // 朝向选择
  directionTypes: number[]
  // 楼层选择
  floorType: string
  floor: SearchMixType
  FLOOR_TYPE: string
  // 房屋配套
  houseMatchingCodes: number[]
  // 标签特色
  houseTagTypes: number[]
}

export interface CheckRentHouseSearch {
  size: number
  current: number
  // 区域
  area: string[]
  regionCodes: string[]
  areaCodes: string[]
  villageCodes: string[]
  // 租金区间
  monthRentType: number
  monthRentSectionVO: SearchMixType
  MONTH_RENT_TYPE: string
  // 面积区间
  buildAreaType: number
  buildAreaSectionVO: SearchMixType
  BUILD_AREA_TYPE: string
  // 户室
  numBedroomTypes: number[]
  // 小区名称
  villageName: string
  // 房源编号
  codeDeal: string
  // 房屋配套
  houseMatchingCodes: number[]
  // 维护人
  relatedPeopleType: number
  relatedPeopleValue: string[]
  relatedPeople: RelatedPeopleType
}

export interface OperatorLog {
  size: number
  current: number
  businessId: string
}
