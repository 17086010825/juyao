/*
 * @Description: 租赁房源详情
 * @Date: 2023-01-28 11:05:31
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-20 15:50:18
 * @FilePath: \juyao-business\src\api\house\rent\detail.ts
 */
import { http } from '@/utils/http'

// ---------------------------------房源基本信息
/**
 * @description: 房源详情
 * @param {*} id
 * @return {*}
 */
export const queryDetails = async (id): Promise<IResponse> => {
  return http.get(`/houseLeaseDetails/queryDetails/${id}`)
}
/**
 * @description: 查看座栋
 * @param {*} id
 * @return {*}
 */
export const queryTung = async (id): Promise<IResponse> => {
  return http.get(`/houseLeaseDetails/queryTung/${id}`)
}
/**
 * @description: 查看底价
 * @param {*} id
 * @return {*}
 */
export const queryPriceSell = async (id, params): Promise<IResponse> => {
  return http.get(`/houseLeaseDetails/queryPriceSell/${id}`, { params })
}
/**
 * @description: 详情操作按钮权限
 * @param {*} id
 * @return {*}
 */
export const operationButtonPermission = async (id): Promise<IResponse> => {
  return http.get(`/houseLeaseOther/operationButtonPermission/${id}`)
}
/**
 * @description: 联系房主
 * @param {*} id
 * @return {*}
 */
export const queryRelationOwner = async (id): Promise<IResponse> => {
  return http.get(`/houseLeaseDetails/queryRelationOwner/${id}`)
}
/**
 * @description: 查看真实号码
 * @param {*} id
 * @return {*}
 */
export const queryRealNumber = async (id): Promise<IResponse> => {
  return http.get(`/houseLeaseDetails/queryRealNumber/${id}`)
}
/**
 * @description: 获取隐号
 * @param {*} id
 * @return {*}
 */
export const queryCainCall = async (params): Promise<IResponse> => {
  return http.get(`/houseLeaseDetails/queryCainCall`, { params })
}
/**
 * @description: 修改电话
 * @param {*} data
 * @return {*}
 */
export const editRealNumber = async (data): Promise<IResponse> => {
  return http.post(`/houseSecondOperation/editRealNumber`, { data })
}
/**
 * @description: 房源分
 * @param {*} id
 * @return {*}
 */
export const queryHousingScore = async (id): Promise<IResponse> => {
  return http.get(`/houseLeaseDetails/queryHousingScore/${id}`)
}
/**
 * @description: 房源维护完整度
 * @param {*} id
 * @return {*}
 */
export const queryMaintainScore = async (id): Promise<IResponse> => {
  return http.get(`/houseLeaseDetails/queryMaintainScore/${id}`)
}

// -----------------------------------------------相关经纪人
/**
 * @description:相关经纪人列表
 * @param {*} id
 * @return {*}
 */
export const queryBrokers = async (id): Promise<IResponse> => {
  return http.get(`/houseLeaseDetails/queryBrokers/${id}`)
}
/**
 * @description:新增议价
 * @param {*} data
 * @return {*}
 */
export const addBargain = async (data): Promise<IResponse> => {
  return http.post(`/houseLeaseDetails/bargain`, { data })
}
/**
 * @description:获取申请变更人员信息
 * @param {*} id
 * @return {*}
 */
// export const getPerson = async (data): Promise<IResponse> => {
//   return http.get(`/houseLeaseDetails/getPerson`, { data })
// }
/**
 * @description:议价人变更
 * @param {*} data
 * @return {*}
 */
export const editBargain = async (data): Promise<IResponse> => {
  return http.put(`/houseLeaseDetails/bargain`, { data })
}
/**
 * @description:获取议价人绑定时间
 * @param {*} id
 * @return {*}
 */
export const bargainTime = async (id): Promise<IResponse> => {
  return http.get(`/houseSecondBargains/bargain/${id}`)
}
/**
 * @description:取消议价人
 * @param {*} id
 * @return {*}
 */
export const bargainCancel = async (id): Promise<IResponse> => {
  return http.delete(`/houseLeaseDetails/bargain/${id}`)
}

/**
 * @description:变更房屋图片人
 * @param {*} id
 * @return {*}
 */
export const imageUpdatePeo = async (id, content): Promise<IResponse> => {
  return http.put(`/houseLeaseDetails/image/${id}/${content}`)
}
/**
 * @description:修改房屋图片人
 * @param {*} id
 * @return {*}
 */
export const modifyImage = async (id, data): Promise<IResponse> => {
  return http.put(`/houseLeaseDetails/modifyImage/${id}`, { data })
}

/**
 * @description:变更户型图片人
 * @param {*} id
 * @return {*}
 */
export const floorImage = async (id, content): Promise<IResponse> => {
  return http.put(`/houseLeaseDetails/floor/${id}/${content}`)
}
/**
 * @description:修改户型图片人
 * @param {*} id
 * @return {*}
 */
export const floorImageEdit = async (id, data): Promise<IResponse> => {
  return http.put(`/houseLeaseDetails/modifyFloor/${id}`, { data })
}

/**
 * @description:变更VR人
 * @param {*} id
 * @return {*}
 */
export const changeVR = async (id, content): Promise<IResponse> => {
  return http.put(`/houseLeaseDetails/changeVR/${id}/${content}`)
}
/**
 * @description:修改VR人
 * @param {*} id
 * @return {*}
 */
export const modifyVRPerson = async (id, data): Promise<IResponse> => {
  return http.put(`/houseLeaseDetails/modifyVRPerson/${id}`, { data })
}
/**
 * @description:获取上传VR人员
 * @param {*} id
 * @return {*}
 */
export const queryVRUser = async (id): Promise<IResponse> => {
  return http.get(`/houseLeaseDetails/queryVRUser/${id}`)
}
/**
 * @description:变更VR人校验
 * @param {*} id
 * @return {*}
 */
export const checkChangeVR = async (id): Promise<IResponse> => {
  return http.get(`/houseLeaseDetails/checkChangeVR/${id}`)
}

/**
 * @description:拿钥匙人新增
 * @param {*} id
 * @return {*}
 */
export const addKeyPerson = async (id, data): Promise<IResponse> => {
  return http.put(`/houseLeaseDetails/addKeyPerson/${id}`, { data })
}
/**
 * @description:拿钥匙人变更
 * @param {*} id
 * @return {*}
 */
export const alterationKeyPerson = async (id, data): Promise<IResponse> => {
  return http.put(`/houseLeaseDetails/alterationKeyPerson/${id}`, { data })
}
/**
 * @description:拿钥匙人取消
 * @param {*} id
 * @return {*}
 */
export const cancelKeyPerson = async (id): Promise<IResponse> => {
  return http.put(`/houseLeaseDetails/cancelKeyPerson/${id}`)
}

/**
 * @description:获取封盘金额
 * @param {*} id
 * @return {*}
 */
export const getSealAmount = async (): Promise<IResponse> => {
  return http.get(`/houseLeaseDetails/getSealAmount`)
}

/**
 * @description:封盘人新增
 * @param {*} id
 * @return {*}
 */
export const addSealCollectionPerson = async (id, data): Promise<IResponse> => {
  return http.put(`/houseLeaseDetails/addSealCollectionPerson/${id}`, { data })
}

/**
 * @description:封盘人修改
 * @param {*} id
 * @return {*}
 */
export const upSealCollectionPerson = async (id, data): Promise<IResponse> => {
  return http.put(`/houseLeaseDetails/upSealCollectionPerson/${id}`, { data })
}

/**
 * @description:封盘人取消
 * @param {*} id
 * @return {*}
 */
export const cancelSealCollectionPerson = async (id): Promise<IResponse> => {
  return http.put(`/houseLeaseDetails/cancelSealCollectionPerson/${id}`)
}

/**
 * @description:独家人新增
 * @param {*} id
 * @return {*}
 */
export const addExclusivePerson = async (id): Promise<IResponse> => {
  return http.put(`/houseLeaseDetails/addExclusivePerson/${id}`)
}
/**
 * @description:独家人变更
 * @param {*} id
 * @return {*}
 */
export const changeExclusivePerson = async (id): Promise<IResponse> => {
  return http.put(`/houseLeaseDetails/changeExclusivePerson/${id}`)
}
/**
 * @description:独家人取消
 * @param {*} id
 * @return {*}
 */
export const cancelExclusivePerson = async (id): Promise<IResponse> => {
  return http.put(`/houseLeaseDetails/cancelExclusivePerson/${id}`)
}

/**
 * @description:获取变更人员信息，公共
 * @param {*} id
 * @return {*}
 */
export const getPerson = async (): Promise<IResponse> => {
  return http.get(`/houseLeaseDetails/getPerson`)
}

/**
 * @description:最近跟进数据
 * @param {*} id
 * @return {*}
 */
export const queryLatelyFollows = async (id, params): Promise<IResponse> => {
  return http.get(`/houseLeaseDetails/queryLatelyFollows/${id}`, { params })
}

/**
 * @description:VR及图片-房屋照片列表
 * @param {*} id
 * @return {*}
 */
export const houseRentImages = async (id): Promise<IResponse> => {
  return http.get(`/houseLeaseImages/listImage/${id}`)
}
/**
 * @description:VR及图片-房屋上传图片保存
 * @param {*} id
 * @return {*}
 */
export const houseRentImagesUpload = async (secondId, data): Promise<IResponse> => {
  return http.post(`/houseLeaseImages/${secondId}`, { data })
}
/**
 * @description:VR及图片-修改图片类型
 * @param {*} id
 * @return {*}
 */
export const changeRentImgType = async (secondId, data): Promise<IResponse> => {
  return http.put(`/houseLeaseImages/updateImageType/${secondId}`, { data })
}
/**
 * @description:VR及图片-设置封面
 * @param {*} id
 * @return {*}
 */
export const houseRentImagesCover = async (id): Promise<IResponse> => {
  return http.put(`/houseLeaseImages/cover/${id}`)
}
/**
 * @description:VR及图片-取消封面
 * @param {*} id
 * @return {*}
 */
export const houseRentImagesCancelCover = async (id, secondId): Promise<IResponse> => {
  return http.put(`/houseLeaseImages/cancelCover/${id}/${secondId}`)
}
/**
 * @description:VR及图片-显示/隐藏图片
 * @param {*} id
 * @return {*}
 */
export const flagShow = async (data): Promise<IResponse> => {
  return http.put(`/houseLeaseImages/flagShow`, { data })
}
/**
 * @description:VR及图片-删除图片
 * @param {*} id
 * @return {*}
 */
export const rentImgDelete = async (data): Promise<IResponse> => {
  return http.delete(`/houseLeaseImages`, { data })
}

/**
 * @description:VR及图片-相关图片列表
 * @param {*} id
 * @return {*}
 */
export const relevantList = async (id): Promise<IResponse> => {
  return http.get(`/houseLeaseImages/listRelevant/${id}`)
}
/**
 * @description:VR及图片-上传相关图片
 * @param {*} id
 * @return {*}
 */
export const relevantSave = async (secondId, data): Promise<IResponse> => {
  return http.post(`/houseLeaseImages/relevant/${secondId}`, { data })
}
/**
 * @description:VR及图片-删除相关图片
 * @param {*} id
 * @return {*}
 */
export const relevantDelete = async (data): Promise<IResponse> => {
  return http.delete(`/houseLeaseImages/relevant`, { data })
}
/**
 * @description:VR及图片-户型图列表
 * @param {*} id
 * @return {*}
 */
export const houseRentFloorPlans = async (id): Promise<IResponse> => {
  return http.get(`/houseLeaseFloorPlans/${id}`)
}
/**
 * @description:VR及图片-户型图删除
 * @param {*} id 房源id
 * @return {*}
 */
export const houseRentFloorPlansDelete = async (id, data): Promise<IResponse> => {
  return http.delete(`/houseLeaseFloorPlans/${id}`, { data })
}
/**
 * @description:VR及图片-选择小区户型图
 * @param {*} id
 * @return {*}
 */
export const queryVillageFloor = async (data): Promise<IResponse> => {
  return http.post(`/houseLeaseFloorPlans/queryVillageFloor`, { data })
}
/**
 * @description:VR及图片-保存选择户型图
 * @param {*} id
 * @return {*}
 */
export const houseRentFloorPlansDic = async (data): Promise<IResponse> => {
  return http.post(`/houseLeaseFloorPlans/dic`, { data })
}

/**
 * @description:跟进记录-全部跟进列表
 * @param {*} id
 * @return {*}
 */
export const detailFollowPage = async (data): Promise<IResponse> => {
  return http.post(`/houseLeaseOther/houseFollowPage`, { data })
}
/**
 * @description:跟进记录-编辑跟进
 * @param {*} id
 * @return {*}
 */
export const editFollowUp = async (id, data): Promise<IResponse> => {
  return http.put(`/houseSecondFollows/editFollowUp/${id}`, { data })
}

/**
 * @description:相似房源-列表
 * @param {*} id
 * @return {*}
 */
export const querySimilarityHouse = async (data): Promise<IResponse> => {
  return http.post(`/houseLeaseOther/querySimilarityHouse`, { data })
}

/**
 * @description:匹配客户-默认列表
 * @param {*} id
 * @return {*}
 */
export const queryGuestList = async (data): Promise<IResponse> => {
  return http.post(`/houseLeaseOther/queryGuestList`, { data })
}
/**
 * @description:匹配客户-本房源条件查询
 * @param {*} id
 * @return {*}
 */
export const queryGuestCondition = async (id): Promise<IResponse> => {
  return http.get(`/houseLeaseOther/queryGuestCondition/${id}`)
}
/**
 * @description:匹配客户-手动匹配列表
 * @param {*} id
 * @return {*}
 */
export const matchCustomersManualList = async (data): Promise<IResponse> => {
  return http.post(`/houseLeaseOther/matchCustomersManualList`, { data })
}

/**
 * @description:详情-跟进记录-列表
 * @param {*} id
 * @return {*}
 */
export const rentFollowList = async (data): Promise<IResponse> => {
  return http.post(`/houseLeaseFollows/page`, { data })
}

/**
 * @description:删除记录-列表
 * @param {*} id
 * @return {*}
 */
export const deleteHouseRecord = async (data): Promise<IResponse> => {
  return http.post(`/deleteHouseRecord/pageLeaseData`, { data })
}

/**
 * @description:收藏-列表
 * @param {*} id
 * @return {*}
 */
export const favoritePage = async (data): Promise<IResponse> => {
  return http.post(`/houseLeaseInfoFavorites/page`, { data })
}

/**
 * @description:vr及图片按钮权限
 * @param {*} id
 * @return {*}
 */
export const imageButton = async (id): Promise<IResponse> => {
  return http.get(`/houseLeaseImages/imageButton/${id}`)
}

/**
 * @description:LPR利率
 * @param {*} id
 * @return {*}
 */
export const getLrpConfig = async (): Promise<IResponse> => {
  return http.get(`/houseSecondOperation/getLrpConfig`)
}

