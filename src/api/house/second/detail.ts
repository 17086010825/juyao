/*
 * @Description: 二手房源详情
 * @Date: 2023-01-28 11:05:31
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-12 13:19:35
 * @FilePath: \juyao-business\src\api\house\second\detail.ts
 */
import { http } from '@/utils/http'

// ---------------------------------房源基本信息
/**
 * @description: 房源详情
 * @param {*} id
 * @return {*}
 */
export const queryDetails = async (id): Promise<IResponse> => {
  return http.get(`/houseSecondDetails/queryDetails/${id}`)
}
/**
 * @description: 查看座栋
 * @param {*} id
 * @return {*}
 */
export const queryTung = async (id): Promise<IResponse> => {
  return http.get(`/houseSecondDetails/queryTung/${id}`)
}
/**
 * @description: 查看底价
 * @param {*} id
 * @return {*}
 */
export const queryPriceSell = async (id, params): Promise<IResponse> => {
  return http.get(`/houseSecondDetails/queryPriceSell/${id}`, { params })
}
/**
 * @description: 详情操作按钮权限
 * @param {*} id
 * @return {*}
 */
export const operationButtonPermission = async (id): Promise<IResponse> => {
  return http.get(`/houseSecondOperation/operationButtonPermission/${id}`)
}
/**
 * @description: 联系房 主
 * @param {*} id
 * @return {*}
 */
export const queryRelationOwner = async (id): Promise<IResponse> => {
  return http.get(`/houseSecondDetails/queryRelationOwner/${id}`)
}
/**
 * @description: 查看真实号码
 * @param {*} id
 * @return {*}
 */
export const queryRealNumber = async (id): Promise<IResponse> => {
  return http.get(`/houseSecondDetails/queryRealNumber/${id}`)
}
/**
 * @description: 获取隐号
 * @param {*} id
 * @return {*}
 */
export const queryCainCall = async (params): Promise<IResponse> => {
  return http.get(`/houseSecondDetails/queryCainCall`, { params })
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
  return http.get(`/houseSecondDetails/queryHousingScore/${id}`)
}
/**
 * @description: 房源维护完整度
 * @param {*} id
 * @return {*}
 */
export const queryMaintainScore = async (id): Promise<IResponse> => {
  return http.get(`/houseSecondDetails/queryMaintainScore/${id}`)
}

// -----------------------------------------------相关经纪人
/**
 * @description:相关经纪人列表
 * @param {*} id
 * @return {*}
 */
export const queryBrokers = async (id): Promise<IResponse> => {
  return http.get(`/houseSecondDetails/queryBrokers/${id}`)
}
/**
 * @description:新增议价
 * @param {*} data
 * @return {*}
 */
export const addBargain = async (data): Promise<IResponse> => {
  return http.post(`/houseSecondDetails/bargain`, { data })
}
/**
 * @description:获取申请变更人员信息
 * @param {*} id
 * @return {*}
 */
// export const getPerson = async (data): Promise<IResponse> => {
//   return http.get(`/houseSecondDetails/getPerson`, { data })
// }
/**
 * @description:议价人变更
 * @param {*} data
 * @return {*}
 */
export const editBargain = async (data): Promise<IResponse> => {
  return http.put(`/houseSecondDetails/bargain`, { data })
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
  return http.delete(`/houseSecondDetails/bargain/${id}`)
}

/**
 * @description:变更房屋图片人
 * @param {*} id
 * @return {*}
 */
export const imageUpdatePeo = async (id, content): Promise<IResponse> => {
  return http.put(`/houseSecondDetails/image/${id}/${content}`)
}
/**
 * @description:修改房屋图片人
 * @param {*} id
 * @return {*}
 */
export const modifyImage = async (id, data): Promise<IResponse> => {
  return http.put(`/houseSecondDetails/modifyImage/${id}`, { data })
}

/**
 * @description:变更户型图片人
 * @param {*} id
 * @return {*}
 */
export const floorImage = async (id, content): Promise<IResponse> => {
  return http.put(`/houseSecondDetails/floor/${id}/${content}`)
}
/**
 * @description:修改户型图片人
 * @param {*} id
 * @return {*}
 */
export const floorImageEdit = async (id, data): Promise<IResponse> => {
  return http.put(`/houseSecondDetails/modifyFloor/${id}`, { data })
}

/**
 * @description:变更VR人
 * @param {*} id
 * @return {*}
 */
export const changeVR = async (id, content): Promise<IResponse> => {
  return http.put(`/houseSecondDetails/changeVR/${id}/${content}`)
}
/**
 * @description:修改VR人
 * @param {*} id
 * @return {*}
 */
export const modifyVRPerson = async (id, data): Promise<IResponse> => {
  return http.put(`/houseSecondDetails/modifyVRPerson/${id}`, { data })
}
/**
 * @description:获取上传VR人员
 * @param {*} id
 * @return {*}
 */
export const queryVRUser = async (id): Promise<IResponse> => {
  return http.get(`/houseSecondDetails/queryVRUser/${id}`)
}
/**
 * @description:变更VR人校验
 * @param {*} id
 * @return {*}
 */
export const checkChangeVR = async (id): Promise<IResponse> => {
  return http.get(`/houseSecondDetails/checkChangeVR/${id}`)
}

/**
 * @description:拿钥匙人新增
 * @param {*} id
 * @return {*}
 */
export const addKeyPerson = async (id, data): Promise<IResponse> => {
  return http.put(`/houseSecondDetails/addKeyPerson/${id}`, { data })
}
/**
 * @description:拿钥匙人变更
 * @param {*} id
 * @return {*}
 */
export const alterationKeyPerson = async (id, data): Promise<IResponse> => {
  return http.put(`/houseSecondDetails/alterationKeyPerson/${id}`, { data })
}
/**
 * @description:拿钥匙人取消
 * @param {*} id
 * @return {*}
 */
export const cancelKeyPerson = async (id): Promise<IResponse> => {
  return http.put(`/houseSecondDetails/cancelKeyPerson/${id}`)
}

/**
 * @description:获取封盘金额
 * @param {*} id
 * @return {*}
 */
export const getSealAmount = async (): Promise<IResponse> => {
  return http.get(`/houseSecondDetails/getSealAmount`)
}

/**
 * @description:封盘人新增
 * @param {*} id
 * @return {*}
 */
export const addSealCollectionPerson = async (id, data): Promise<IResponse> => {
  return http.put(`/houseSecondDetails/addSealCollectionPerson/${id}`, { data })
}

/**
 * @description:封盘人修改
 * @param {*} id
 * @return {*}
 */
export const upSealCollectionPerson = async (id, data): Promise<IResponse> => {
  return http.put(`/houseSecondDetails/upSealCollectionPerson/${id}`, { data })
}

/**
 * @description:封盘人取消
 * @param {*} id
 * @return {*}
 */
export const cancelSealCollectionPerson = async (id): Promise<IResponse> => {
  return http.put(`/houseSecondDetails/cancelSealCollectionPerson/${id}`)
}

/**
 * @description:独家人新增
 * @param {*} id
 * @return {*}
 */
export const addExclusivePerson = async (id): Promise<IResponse> => {
  return http.put(`/houseSecondDetails/addExclusivePerson/${id}`)
}
/**
 * @description:独家人变更
 * @param {*} id
 * @return {*}
 */
export const changeExclusivePerson = async (id): Promise<IResponse> => {
  return http.put(`/houseSecondDetails/changeExclusivePerson/${id}`)
}
/**
 * @description:独家人取消
 * @param {*} id
 * @return {*}
 */
export const cancelExclusivePerson = async (id): Promise<IResponse> => {
  return http.put(`/houseSecondDetails/cancelExclusivePerson/${id}`)
}

/**
 * @description:获取变更人员信息，公共
 * @param {*} id
 * @return {*}
 */
export const getPerson = async (): Promise<IResponse> => {
  return http.get(`/houseSecondDetails/getPerson`)
}


/**
 * @description:最近跟进数据
 * @param {*} id
 * @return {*}
 */
export const queryLatelyFollows = async (id, params): Promise<IResponse> => {
  return http.get(`/houseSecondDetails/queryLatelyFollows/${id}`, { params })
}

/**
 * @description:VR及图片-房屋照片列表
 * @param {*} id
 * @return {*}
 */
export const houseSecondImages = async (id): Promise<IResponse> => {
  return http.get(`/houseSecondImages/${id}`)
}
/**
 * @description:VR及图片-房屋上传图片保存
 * @param {*} id
 * @return {*}
 */
export const houseSecondImagesUpload = async (secondId, data): Promise<IResponse> => {
  return http.post(`/houseSecondImages/${secondId}`, { data })
}
/**
 * @description:VR及图片-修改图片类型
 * @param {*} id
 * @return {*}
 */
export const changeSecondImgType = async (secondId, data): Promise<IResponse> => {
  return http.put(`/houseSecondImages/updateImageType/${secondId}`, { data })
}
/**
 * @description:VR及图片-设置封面
 * @param {*} id
 * @return {*}
 */
export const houseSecondImagesCover = async (id): Promise<IResponse> => {
  return http.put(`/houseSecondImages/cover/${id}`)
}
/**
 * @description:VR及图片-取消封面
 * @param {*} id
 * @return {*}
 */
export const houseSecondImagesCancelCover = async (id, secondId): Promise<IResponse> => {
  return http.put(`/houseSecondImages/cancelCover/${id}/${secondId}`)
}
/**
 * @description:VR及图片-显示/隐藏图片
 * @param {*} id
 * @return {*}
 */
export const flagShow = async (data): Promise<IResponse> => {
  return http.put(`/houseSecondImages/flagShow`, { data })
}
/**
 * @description:VR及图片-删除图片
 * @param {*} id
 * @return {*}
 */
export const secondImgDelete = async (data): Promise<IResponse> => {
  return http.delete(`/houseSecondImages`, { data })
}

/**
 * @description:VR及图片-相关图片列表
 * @param {*} id
 * @return {*}
 */
export const relevantList = async (id): Promise<IResponse> => {
  return http.get(`/houseSecondImages/relevant/${id}`)
}
/**
 * @description:VR及图片-上传相关图片
 * @param {*} id
 * @return {*}
 */
export const relevantSave = async (secondId, data): Promise<IResponse> => {
  return http.post(`/houseSecondImages/relevant/${secondId}`, { data })
}
/**
 * @description:VR及图片-删除相关图片
 * @param {*} id
 * @return {*}
 */
export const relevantDelete = async (data): Promise<IResponse> => {
  return http.delete(`/houseSecondImages/relevant`, { data })
}
/**
 * @description:VR及图片-户型图列表
 * @param {*} id
 * @return {*}
 */
export const houseSecondFloorPlans = async (id): Promise<IResponse> => {
  return http.get(`/houseSecondFloorPlans/${id}`)
}
/**
 * @description:VR及图片-户型图删除
 * @param {*} id 房源id
 * @return {*}
 */
export const houseSecondFloorPlansDelete = async (id, data): Promise<IResponse> => {
  return http.delete(`/houseSecondFloorPlans/${id}`, { data })
}
/**
 * @description:VR及图片-选择小区户型图
 * @param {*} id
 * @return {*}
 */
export const queryVillageFloor = async (data): Promise<IResponse> => {
  return http.post(`/houseSecondFloorPlans/queryVillageFloor`, { data })
}
/**
 * @description:VR及图片-保存选择户型图
 * @param {*} id
 * @return {*}
 */
export const houseSecondFloorPlansDic = async (data): Promise<IResponse> => {
  return http.post(`/houseSecondFloorPlans/dic`, { data })
}

/**
 * @description:跟进记录-全部跟进列表
 * @param {*} id
 * @return {*}
 */
export const detailFollowPage = async (data): Promise<IResponse> => {
  return http.post(`/houseSecondOther/houseFollowPage`, { data })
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
  return http.post(`/houseSecondOther/querySimilarityHouse`, { data })
}

/**
 * @description:匹配客户-默认列表
 * @param {*} id
 * @return {*}
 */
export const queryGuestList = async (data): Promise<IResponse> => {
  return http.post(`/houseSecondOther/queryGuestList`, { data })
}
/**
 * @description:匹配客户-本房源条件查询
 * @param {*} id
 * @return {*}
 */
export const queryGuestCondition = async (id): Promise<IResponse> => {
  return http.get(`/houseSecondOther/queryGuestCondition/${id}`)
}
/**
 * @description:匹配客户-手动匹配列表
 * @param {*} id
 * @return {*}
 */
export const matchCustomersManualList = async (data): Promise<IResponse> => {
  return http.post(`/houseSecondOther/matchCustomersManualList`, { data })
}

/**
 * @description:跟进记录-列表
 * @param {*} id
 * @return {*}
 */
export const followList = async (data): Promise<IResponse> => {
  return http.post(`/houseSecondFollows/page`, { data })
}

/**
 * @description:查询今日数量和是否可跳转降价房源(PC)
 * @param {*} id
 * @return {*}
 */
export const pcQueryState = async (): Promise<IResponse> => {
  return http.get(`/houseSecondPriceChanges/pcQueryState`)
}
/**
 * @description:查询今日数量和是否可跳转降价房源(PC)
 * @param {*} id
 * @return {*}
 */
export const queryList = async (data): Promise<IResponse> => {
  return http.post(`/houseSecondPriceChanges/queryList`, { data })
}
/**
 * @description:vr及图片按钮权限
 * @param {*} id
 * @return {*}
 */
export const imageButton = async (id): Promise<IResponse> => {
  return http.get(`/houseSecondImages/imageButton/${id}`)
}
