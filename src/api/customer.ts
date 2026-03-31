/*
 * @Description: 客源API
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-01 08:57:28
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-16 15:10:13
 */
import { http } from '@/utils/http'
import * as mockApi from '@/utils/mock'

// 客源-客源管理-新增买新房客源+需求
export const addNewCustomerDemand = (data: {
  guestInfo: {
    id: any
    guestName: any
    guestSex: number
    guestSource: any
    guestQual: any
    guestHaveHouse: any
    demandType: any
    guestTelList: { key: number; guestRelationType: number; guestTel: string }[]
    guestAge: any
    guestMaritalStatus: any
    guestNation: any
    guestIdCard: any
    remark: any
    version: any
  }
  guestDetail: {
    expectAreaCodes: any[]
    demandLevel: number
    isUrgent: number
    direction: any
    purpose: any
    priceMin: any
    priceMax: any
    areaMin: any
    areaMax: any
    roomCode: any[]
    orientation: any
    floorMin: any
    floorMax: any
    renovationCode: any[]
    demandProperty: any[]
    houseNewStatus: any
    payType: any
    beginPayMin: any
    beginPayMax: any
    monthPayMin: any
    monthPayMax: any
    remark: any
    version: number
  }
}) => {
  return http.post(`/guestInfos/new`, { data })
}

// 客源-客源管理-新增买新房需求
export const addNewDemand = (guestId: string, data: object) => {
  return http.post(`/guestInfoDetails/new/${guestId}`, { data })
}

// 客源-客源管理-新增买二手需求
export const addSecondDemand = (guestId: string, data: object) => {
  return http.post(`/guestInfoDetails/second/${guestId}`, { data })
}

// 客源-客源管理-新增租房需求
export const addRentDemand = (guestId: string, data: object) => {
  return http.post(`/guestInfoDetails/lease/${guestId}`, { data })
}

// 客源-客源管理-新增金融需求
export const addFinancialDemand = (guestId: string, data: object) => {
  return http.post(`/guestInfoDetails/finance/${guestId}`, { data })
}

// 客源-客源管理-新增装修需求
export const addFitmentDemand = (guestId: string, data: object) => {
  return http.post(`/guestInfoDetails/decorate/${guestId}`, { data })
}

// 客源-客源管理-新增买二手需求
export const addSecondCustomerDemand = (data: object) => {
  return http.post(`/guestInfos/second`, { data })
}

// 客源-客源管理-新增租赁需求
export const addRentCustomerDemand = (data: {
  guestInfo: {
    id: any
    guestName: any
    guestSex: number
    guestSource: any
    guestQual: any
    guestHaveHouse: any
    demandType: any
    guestTelList: { key: number; guestRelationType: number; guestTel: string }[]
    guestAge: any
    guestMaritalStatus: any
    guestNation: any
    guestIdCard: any
    remark: any
    version: any
  }
  guestDetail: {
    expectAreaCodes: any[]
    demandLevel: number
    isUrgent: number
    purpose: any
    leasePayCycle: any[]
    priceMin: any
    priceMax: any
    areaMin: any
    areaMax: any
    roomCode: any[]
    leaseFacilities: any[]
    floorMin: any
    floorMax: any
    orientation: any
    remark: any
    version: any
  }
}) => {
  return http.post(`/guestInfos/lease`, { data })
}

// 客源-客源管理-新增金融需求
export const addFinancialCustomerDemand = (data: {
  guestInfo: {
    id: any
    guestName: any
    guestSex: number
    guestSource: any
    guestQual: any
    guestHaveHouse: any
    demandType: any
    guestTelList: { key: number; guestRelationType: number; guestTel: string }[]
    guestAge: any
    guestMaritalStatus: any
    guestNation: any
    guestIdCard: any
    remark: any
    version: any
  }
  guestDetail: {
    expectAreaCodes: any
    demandLevel: number
    isUrgent: number
    financeLoanPrice: any
    financeLoanTerm: any[]
    financeLoanType: any[]
    financeCustomerAssets: any
    financeCustomerLiabilities: any
    financeCustomerReputation: any
    remark: any
    version: any
  }
}) => {
  return http.post(`/guestInfos/finance`, { data })
}

// 客源-客源管理-新增装修需求
export const addFitmentCustomerDemand = (data: {
  guestInfo: {
    id: any
    guestName: any
    guestSex: number
    guestSource: any
    guestQual: any
    guestHaveHouse: any
    demandType: any
    guestTelList: { key: number; guestRelationType: number; guestTel: string }[]
    guestAge: any
    guestMaritalStatus: any
    guestNation: any
    guestIdCard: any
    remark: any
    version: any
  }
  guestDetail: {
    expectAreaCodes: any[]
    demandLevel: number
    isUrgent: number
    priceMin: any
    priceMax: any
    decorateArea: any
    decorCustomerStyle: any[]
    address: any
    remark: any
    version: number
  }
}) => {
  return http.post(`/guestInfos/decorate`, { data })
}

// 客源-客源管理-全部tab
export const getCustomerTabAll = (data: object) => {
  return http.post('/guestInfos/page/all', { data })
}

// 客源-客源管理-买二手tab
export const getCustomerTabSecond = (data: object) => {
  return http.post('/guestInfos/page/second', { data })
}

// 客源-客源管理-买新房tab
export const getCustomerTabNew = (data: object) => {
  return http.post('/guestInfos/page/new', { data })
}

// 客源-客源管理-租房tab
export const getCustomerTabRent = (data: object) => {
  return http.post('/guestInfos/page/lease', { data })
}

// 客源-客源管理-金融tab
export const getCustomerTabFinancial = (data: object) => {
  return http.post('/guestInfos/page/finance', { data })
}

// 客源-客源管理-装修tab
export const getCustomerTabFitment = (data: object) => {
  return http.post('/guestInfos/page/decorate', { data })
}

// 客源-客源管理-已成交tab
export const getCustomerTabTraded = (data: object) => {
  return http.post('/guestInfos/page/deal', { data })
}

// 客源-客源管理-无效池tab
export const getCustomerTabInvalid = (data: object) => {
  return http.post('/invalidPond/page', { data })
}

// 客源-客源管理-淘宝池tab
export const getCustomerTabTaoBao = (data: object) => {
  return http.post('/taobaoPond/page', { data })
}

// 客源-客源管理-编辑客源信息
export const editCustomerInfo = (guestId: string, version: number, data: object) => {
  return http.put(`/guestInfos/${guestId}/${version}`, { data })
}

// 客源-客源管理-无效池-认领
export const customerApplyFromInvalid = (id: string, version: number) => {
  return http.put(`/invalidPond/claimOne/${id}/${version}`)
}

// 客源-客源管理-无效池-批量认领
export const customerBatchApplyFromInvalid = (data: object) => {
  return http.put(`/invalidPond/claimMany`, { data })
}

// 客源-客源管理-无效池-分配
export const customerAllocationFromInvalid = (data: object) => {
  return http.put(`/invalidPond/distributionOne`, { data })
}

// 客源-客源管理-无效池-批量分配
export const customerBatchAllocationFromInvalid = (data: object) => {
  return http.put(`/invalidPond/distributionMany`, { data })
}

// 客源-客源管理-淘宝池-淘宝
export const customerSetTaoBao = (id: string, version: number) => {
  return http.put(`/taobaoPond/taobaoOne/${id}/${version}`)
}

// 客源-客源管理-淘宝池-批量淘宝
export const customerBatchTaoBao = (data: object) => {
  return http.put(`/taobaoPond/taobaoMany`, { data })
}

// 客源-客源管理-淘宝池-单个分配
export const customerAllocationFromTaoBao = (data: object) => {
  return http.put(`/taobaoPond/distributionOne`, { data })
}

// 客源-客源管理-淘宝池-批量分配
export const customerBatchAllocationFromTaoBao = (data: object) => {
  return http.put(`/taobaoPond/distributionMany`, { data })
}

// 客源-客源需求详情
export const getCustomerDetail = (guestId: string) => {
  return http.get(`/guestInfoDetails/${guestId}`)
}

// 客源-客源信息详情
export const getCustomerInfo = (guestId: string, type: number) => {
  return http.get(`/guestInfos/${guestId}/${type}`)
}

// 客源-客源管理-买新房-获取楼盘信息
export const getNewHouseInfo = (houseId: string) => {
  return http.get(`/houseNewsInfos/${houseId}`)
}

// 客源-客源管理-买新房-新房楼盘列表
export const getNewHouseBuildingList = () => {
  return new Promise((resolve) => {
    resolve({ code: 200 })
  })
}

// 客源-客源管理-新房报备
export const saveNewHouseReport = (data: object) => {
  return http.post(`/guestHouseTasks`, { data })
}

// 客源-新房业务记录-编辑报备
export const updateNewHouseReport = (id: string, data: object) => {
  return http.put(`/guestHouseTasks/${id}`, { data })
}

// 客源-新房报备-查看报备规则
export const getNewHouseReportRule = (houseId: string) => {
  return http.get(`/houseNewsInfos/rule/customer/${houseId}`)
}

// 客源-新房业务记录-查看报备规则
export const getNewHouseRecordRule = (recordId: string) => {
  return http.get(`/guestHouseTasks/rules/${recordId}`)
}

// 客源-新房业务记录-列表
export const getNewHouseHistoryList = (data: object) => {
  return http.post(`/guestHouseTasks/page`, { data })
}

// 客源-新房业务记录-报备撤回
export const revokeReportRecord = (id: string, version: number) => {
  return http.put(`/guestHouseTasks/recall/${id}/${version}`)
}
// 客源-新房业务记录-到访撤回
export const revokeVisitRecord = (id: string, version: number) => {
  return http.put(`/guestHouseTaskVisits/recall/${id}/${version}`)
}
// 客源-新房业务记录-认购撤回
export const revokeSubscribeRecord = (id: string, version: number) => {
  return http.put(`/guestHouseTaskSubscriptions/recall/${id}/${version}`)
}

// 客源-新房业务记录-查看报备详情
export const getNewHouseReportInfo = (id: string) => {
  return http.get(`/guestHouseTasks/${id}`)
}

// 客源-新房业务记录-查看认购信息
export const getSubscribeInfo = (id: string) => {
  return http.get(`/guestHouseTaskSubscriptions/${id}`)
}

// 客源-新房业务记录-门店佣金规则
export const getCommissionRuleByStore = (data: object) => {
  return http.post(`/houseNewsCommissionRuleCompanys/store/list`, { data })
}

// 客源-新房业务记录-查询全部报备、到访、认购详情
export const getNewHouseReportDetail = (id: string) => {
  return http.get(`/guestHouseTasks/details/${id}`)
}

// 客源-新房业务记录-删除
export const deleteNewHouseRecord = (id: string, version: number) => {
  return http.delete(`/guestHouseTasks/${id}/${version}`)
}

// 客源-新房业务记录-查看到访信息
export const getVisitInfo = (id: string) => {
  return http.get(`/guestHouseTaskVisits/${id}`)
}

// 客源-新房业务记录-更新到访信息
export const updateVisitInfo = (id: string, data: object) => {
  return http.put(`/guestHouseTaskVisits/${id}`, { data })
}

// 客源-新房业务记录-确认到访
export const saveConfirmVisit = (data: object) => {
  return http.post(`guestHouseTaskVisits`, { data })
}

// 客源-新房业务记录-放弃到访
export const waiveNewHouseRecord = (id: string, version: number) => {
  return http.put(`/guestHouseTaskVisits/cancel/${id}/${version}`)
}

// 客源-新房业务记录-认购
export const saveCustomerSubscribe = (data: object) => {
  return http.post(`/guestHouseTaskSubscriptions`, { data })
}

// 客源-新房业务记录-编辑认购
export const updateCustomerSubscribe = (id: string, data: object) => {
  return http.put(`/guestHouseTaskSubscriptions/${id}`, { data })
}

// 客源-新房业务记录-认购-选择佣金规则
export const getCommissionRuleList = (id: string) => {
  return new Promise((resolve) => {
    resolve({ code: 200 })
  })
}

// 客源-写跟进
export const saveCustomerWriteFollow = (data: object) => {
  return http.post(`/guestDetailFollows`, { data })
}

// 客源-跟进记录
export const getFollowRecordList = (data: object) => {
  return http.post(`/guestDetailFollows/page`, { data })
}

// 客源-买新房需求信息
export const getNewHouseDemandInfo = (demandId: string) => {
  return http.get(`/guestInfoDetails/new/${demandId}`)
}

// 客源-买新房需求信息-编辑
export const editNewCustomerDemand = (demandId: string, version: number, data: object) => {
  return http.put(`/guestInfoDetails/new/${demandId}/${version}`, { data })
}

// 客源-买二手需求信息-编辑
export const editSecondCustomerDemand = (demandId: string, version: number, data: object) => {
  return http.put(`/guestInfoDetails/second/${demandId}/${version}`, { data })
}

// 客源-租房需求信息-编辑
export const editRentCustomerDemand = (demandId: string, version: number, data: object) => {
  return http.put(`/guestInfoDetails/lease/${demandId}/${version}`, { data })
}

// 客源-金融需求信息-编辑
export const editFinancialCustomerDemand = (demandId: string, version: number, data: object) => {
  return http.put(`/guestInfoDetails/finance/${demandId}/${version}`, { data })
}

// 客源-装修需求信息-编辑
export const editFitmentCustomerDemand = (demandId: string, version: number, data: object) => {
  return http.put(`/guestInfoDetails/decorate/${demandId}/${version}`, { data })
}

// 客源-买二手房需求信息
export const getSecondHouseDemandInfo = (demandId: string) => {
  return http.get(`/guestInfoDetails/second/${demandId}`)
}

// 客源-租房需求信息
export const getRentHouseDemandInfo = (demandId: string) => {
  return http.get(`/guestInfoDetails/lease/${demandId}`)
}

// 客源-金融需求信息
export const getFinancialHouseDemandInfo = (demandId: string) => {
  return http.get(`/guestInfoDetails/finance/${demandId}`)
}

// 客源-装修需求信息
export const getFitmentHouseDemandInfo = (demandId: string) => {
  return http.get(`/guestInfoDetails/decorate/${demandId}`)
}

// 客源-无效客源-审核列表
export const getInvalidList = (data: object) => {
  return http.post(`/flow/guestInvalids/page`, { data })
}

// 客源-买新房-新房列表
export const getNewHouseList = (data: object) => {
  return http.post(`/houseNewsInfos/page`, { data })
}

// 客源-买新房-新房列表（无分页）
export const getNewHouseListNotPage = (data: object) => {
  return http.post(`/houseNewsInfos/list`, { data })
}

// 客源-新增买新房需求
export const addNewHouseDemandFromDetail = (data: object) => {
  return new Promise((resolve) => {
    resolve({ code: 200 })
  })
}

// 客源-编辑买新房需求
export const editNewHouseDemandFromDetail = (data: object) => {
  return new Promise((resolve) => {
    resolve({ code: 200 })
  })
}

// 客源-合作客-获取发起合作的客源信息
export const getCustomerCooperateInfo = (guestId: string) => {
  return http.get(`/guestTogetherPublishers/initTogether/${guestId}`)
}

// 客源-合作客-获取合作客详情
export const getCooperateDetailInfo = (id: string) => {
  return http.get(`/guestTogetherPublishers/${id}`)
}

// 客源-合作客-发起合作客
export const saveStartPartner = (data: object) => {
  return http.post(`/guestTogetherPublishers`, { data })
}

// 客源-合作客-编辑合作客信息
export const updatePartnerInfo = (id: string, version: number, data: object) => {
  return http.put(`/guestTogetherPublishers/update/${id}/${version}`, { data })
}

// 客源-合作客-我接受的合作客详情
export const getAcceptCooperateInfo = (cooperateId: string) => {
  return http.get(`/guestTogetherReceivers/detail/${cooperateId}`)
}

// 客源-合作客-我发起的合作客详情
export const getInitiatedCooperateInfo = (cooperateId: string, type: number) => {
  return http.get(`/guestTogetherPublishers/detail/${cooperateId}/${type}`)
}

// 客源-合作客-继续邀请
export const goOnInvite = (id: string, version: number, data: object) => {
  return http.put(`/guestTogetherPublishers/${id}/${version}`, { data })
}

// 客源-买新房-转入金融
export const saveTransferFinancial = (guestId: string, receiverId: string) => {
  return http.post(`/guestInfos/into/finance/${guestId}/${receiverId}`)
}

// 客源-买新房-转入装修
export const saveTransferFitment = (guestId: string, receiverId: string) => {
  return http.post(`/guestInfos/into/decorate/${guestId}/${receiverId}`)
}

// 客源-批量转移客源
export const saveBatchTransferCustomer = (data: object) => {
  return http.post(`/guestInfos/transfers`, { data })
}

// 客源-单个转移客源
export const saveSingleTransferCustomer = (data: object) => {
  return http.post(`/guestInfos/transfer`, { data })
}

// 客源-放入淘宝
export const saveTransferTaoBao = (guestId: string, version: number) => {
  return http.put(`/taobaoPond/addTaoBaoPond/${guestId}/${version}`)
}

// 客源-移除客源
export const deleteCustomerInfo = (guestId: string, version: number) => {
  return http.put(`/guestInfos/removeTogether/${guestId}/${version}`)
}

// 客源-买新房-查看客户电话
export const getCustomerTel = (guestId: string) => {
  return http.get(`/guestInfos/tel/${guestId}`)
}

// 客源-查看客户真实电话号
export const getCustomerRealTel = (telId: string) => {
  return http.get(`/guestInfos/telId/${telId}`)
}

// 客源-买新房-查看身份证号
export const getCustomerIdCard = (guestId: string) => {
  return http.get(`/guestInfos/idCard/${guestId}`)
}

// 客源-买新房-申请无效
export const saveApplyInvalid = (guestId: string, version: number, data: object) => {
  return http.put(`/guestInfos/invalid/${guestId}/${version}`, { data })
}

// 客源-买二手-获取客源详情
export const getCustomerInfoByBooked = (data: object) => {
  return new Promise((resolve) => {
    resolve({ code: 200 })
  })
}

// 客源-买二手-录约看
export const saveSecondWriteBooked = (data: object) => {
  return http.post(`/guestReservationLooks`, { data })
}

// 客源-买二手-二手房源列表
export const getSecondHouseList = (data: object) => {
  return http.post(`/houseSecondInfos/queryGuestMatching`, { data })
}

// 客源-买二手-二手房源详情
export const getSecondHouseInfoById = (houseId: string) => {
  return http.get(`/houseSecondDetails/queryDetails/${houseId}`)
}

// 客源-录带看
export const saveSecondWriteTake = (data: object) => {
  return http.post(`/guestDetailTakeLooks`, { data })
}

// 客源-买二手-查询二手约看记录
export const getBookedTabSecondList = (data: object) => {
  return http.post(`/guestReservationLooks/page/second`, { data })
}

// 客源-约看记录-批量删除
export const deleteBatchBookedRecord = (data: object) => {
  return http.delete(`/guestReservationLooks/deleteAll`, { data })
}

// 客源-约看记录-删除约看
export const deleteBookedRecord = (id: string, version: number) => {
  return http.delete(`/guestReservationLooks/${id}/${version}`)
}

// 客源-约看记录-取消约看
export const cancelCustomerBooked = (id: string, version: number) => {
  return http.put(`/guestReservationLooks/cancel/${id}/${version}`)
}

// 客源-买二手-获取带看详情
export const getCustomerTakeInfo = (bookId: string) => {
  return http.get(`/guestReservationLooks/${bookId}`)
}

// 客源-带看-买二手列表
export const getTakeTabSecondList = (data: object) => {
  return http.post(`/guestDetailTakeLooks/page/second`, { data })
}

// 客源-带看-买二手写房评
export const saveWriteEvaluate = (lookId: string, houseId: string, data: object) => {
  return http.post(`/guestDetailTakeLooks/writeComment/${lookId}/${houseId}`, { data })
}

// 客源-带看-写反馈
export const saveWriteFeedback = (id: string, version: number, data: object) => {
  return http.put(`/guestDetailTakeLooks/writeFeedback/${id}/${version}`, { data })
}

// 客源-带看记录-删除
export const deleteTakeRecord = (id: string, version: number) => {
  return http.delete(`/guestDetailTakeLooks/${id}/${version}`)
}

// 客源-租房-房源列表
export const getRentHouseList = (data: object) => {
  return http.post(`/houseLeaseInfos/queryGuestMatching`, { data })
}

// // 客源-录带看
// export const saveCustomerWriteTake = (data: object) => {
//   return new Promise((resolve) => {
//     resolve({ code: 200 })
//   })
// }

// 客源-租房-约看记录
export const getBookedTabRentList = (data: object) => {
  return http.post(`/guestReservationLooks/page/lease`, { data })
}

// 客源-租房-带看记录
export const getTakeTabRentList = (data: object) => {
  return http.post(`/guestDetailTakeLooks/page/lease`, { data })
}

// 客源-租房-编辑需求信息
export const editRentHouseDemandFromDetail = (detailId: string, version: number, data: object) => {
  // return http.put(`/guestInfoDetails/lease/${detailId}/${version}`, {data})
  return new Promise((resolve) => {
    resolve({ code: 200 })
  })
}

// 客源-编辑金融需求信息
export const updateFinancialDemandFromDetail = (guestId: string, version: number, data: object) => {
  // return http.put(`/guestInfoDetails/decorate/${guestId}/${version}`, { data })
  return new Promise((resolve) => {
    resolve({ code: 200 })
  })
}

// 客源-编辑装修需求信息
export const updateFitmentDemandFromDetail = (guestId: string, version: number, data: object) => {
  // return http.put(`/guestInfoDetails/decorate/${guestId}/${version}`, { data })
  return new Promise((resolve) => {
    resolve({ code: 200 })
  })
}

// 客源-合作客-合作池
export const getCooperatePoolList = (data: object) => {
  return http.post(`/guestTogetherReceivers/page/together`, { data })
}

// 客源-合作客-我发起的
export const getInitiatedCooperateList = (data: {
  current: number
  size: number
  guestInfo: unknown
  demandLevel: number[]
  demandType: number[]
  status: number[]
  publisherTime: string[]
}) => {
  return http.post(`/guestTogetherPublishers/page`, { data })
}

// 客源-合作客-重新发起合作
export const restartCooperateWithInitiated = (id: string) => {
  return http.put(`/guestTogetherPublishers/repeat/${id}`)
}

// 客源-合作客-我接受的
export const getAcceptedCooperateList = (data: {
  current: number
  size: number
  guestInfo: unknown
  demandLevel: number[]
  demandType: number[]
  publisherBrokerId: string[]
  publisherBrokerIds: string[]
  maintenance: number
  receiverTime: string[]
}) => {
  return http.post(`/guestTogetherReceivers/page/receiver`, { data })
}

// 客源-合作客-接受合作
export const acceptCooperation = (id: string, version: number) => {
  return http.put(`/guestTogetherReceivers/accept/${id}/${version}`)
}

// 客源-合作客-拒绝合作
export const refuseCooperation = (id: string, version: number) => {
  return http.put(`/guestTogetherReceivers/refuse/${id}/${version}`)
}

// 客源-合作客-取消合作
export const cancelCooperateWithInitiated = (id: string, version: number) => {
  return http.delete(`/guestTogetherPublishers/cancel/${id}/${version}`)
}

// 客源-审核-无效池客源审核通过
export const invalidCustomerPass = (data: object) => {
  return http.put(`/flow/guestInvalids/checkAdopt`, { data })
}

// 客源-审核-无效池客源审核驳回
export const invalidCustomerReject = (data: object) => {
  return http.put(`/flow/guestInvalids/reject`, { data })
}

// 客源-操作日志
export const getCustomerDemandLogList = (data: object) => {
  return http.post(`/businessLogs/page`, { data })
}

// 客源-匹配二手房源-获取特色标签
export const getSecondHouseFeatures = () => {
  return http.get(`/houseSecondInfos/queryGuestTag`)
}

// 新房-申请报备-客源列表
export const newHouseApplicationCustomerList = (data?: { guestName: any; guestTel: any; needType: number }) => {
  return http.post(`/guestInfos/page`, { data })
}

// 客源-租房-租房房源详情
export const getRentHouseInfoById = (houseId: string) => {
  return http.get(`/houseLeaseDetails/queryDetails/${houseId}`)
}
