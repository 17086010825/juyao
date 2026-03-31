/*
 * @Description: 人事管理
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-09-26 09:06:14
 * @LastEditors: sunye
 * @LastEditTime: 2023-04-19 17:03:05
 */
import { http } from '../utils/http'

// 人事档案：列表
export const getPersonnelList = (data: object) => {
  return http.post(`/adminUsers/page`, { data })
}

// 用户档案信息：新增
export const saveArchives = (data: object) => {
  return http.post(`/adminUsers`, { data })
}

// 用户档案信息：更新
export const updateArchives = (id: string, data: object) => {
  return http.put(`/adminUsers/userInfo/${id}`, { data })
}

// 用户档案信息：信息
export const getArchivesById = (id: string) => {
  return http.get(`/adminUsers/userInfo/${id}`)
}

// 人事档案信息：获取用户信息
export const getArchivesUserInfo = (id: string) => {
  return http.get(`/adminUsers/userInfo/${id}`)
}

// 人事档案信息：更新用户信息
export const updateArchivesUserInfo = (id: string, data: object) => {
  return http.put(`/adminUsers/userInfo/${id}`, { data })
}

// 人事档案信息：获取个人信息
export const getArchivesPersonal = (id: string) => {
  return http.get(`/adminUsers/userPersonal/${id}`)
}

// 人事档案信息：更新个人信息
export const updatePersonal = (id: string, data: object) => {
  return http.put(`/adminUsers/userPersonal/${id}`, { data })
}

// 人事档案信息：获取工作信息
export const getArchivesJobInfo = (id: string) => {
  return http.get(`/adminUsers/userWork/${id}`)
}

// 人事档案信息：更新工作信息
export const updateUpdateJobInfo = (id: string, data: object) => {
  return http.put(`/adminUsers/userWork/${id}`, { data })
}

// 人事档案信息：获取合同信息
export const getArchivesContract = (id: string) => {
  return http.get(`/adminUsers/userContacts/${id}`)
}

// 人事档案信息：更新合同信息
export const updateArchivesContract = (id: string, data: object) => {
  return http.put(`/adminUsers/userContacts/${id}`, { data })
}

// 人事档案信息：获取社保信息
export const getArchivesSocial = (id: string) => {
  return http.get(`/adminUsers/userSocial/${id}`)
}

// 人事档案信息：更新社保信息
export const updateArchivesSocial = (id: string, data: object) => {
  return http.put(`/adminUsers/userSocial/${id}`, { data })
}

// 人事档案信息：获取工作经历信息
export const getArchivesExperience = (id: string) => {
  return http.get(`/adminUsers/userWorking/${id}`)
}

// 人事档案信息：更新工作经历信息
export const updateArchivesExperience = (id: string, data: object) => {
  return http.put(`/adminUsers/userWorking/${id}`, { data })
}

// 人事档案信息：获取证明材料列表
export const getArchivesProve = (id: string) => {
  return http.get(`/adminUsers/userProve/${id}`)
}

// 人事档案信息：新增证明材料
export const saveArchivesProve = (id: string, data: object) => {
  return http.put(`/adminUsers/userProve/${id}`, { data })
}

// 人事档案信息：删除证明材料
export const deleteArchivesProve = (proveId: string, version: number) => {
  return http.delete(`/adminUsers/userProve/${proveId}/${version}`)
}

// 人事档案信息：获取银行卡信息
export const getArchivesBankCard = (id: string) => {
  return http.get(`/adminUsers/userBank/${id}`)
}

// 人事档案信息：更新银行卡信息
export const updateArchivesBankCard = (id: string, data: object) => {
  return http.put(`/adminUsers/userBank/${id}`, { data })
}

// 人事档案信息：获取紧急联系人
export const getArchivesEmergency = (id: string) => {
  return http.get(`/adminUsers/userCall/${id}`)
}

// 人事档案信息：更新急联系人
export const updateArchivesEmergency = (id: string, data: object) => {
  return http.put(`/adminUsers/userCall/${id}`, { data })
}

// 人事档案信息：获取家庭信息
export const getArchivesFamily = (id: string) => {
  return http.get(`/adminUsers/userFamily/${id}`)
}

// 人事档案信息：更新家庭系信息
export const updateArchivesFamily = (id: string, data: object) => {
  return http.put(`/adminUsers/userFamily/${id}`, { data })
}

// 人事档案信息：获取授权需求类型信息
export const getArchivesAuthorization = (id: string) => {
  return http.get(`/adminUsers/need/${id}`)
}

// 人事档案信息：更新授权需求类型信息
export const updateArchivesAuthorization = (id: string, data: object) => {
  return http.put(`/adminUsers/updateNeed/${id}`, { data })
}

// 人事档案信息：锁定用户
export const lockUser = (id: string, version: number) => {
  return http.put(`/adminUsers/locking/${id}/${version}`)
}

// 人事档案信息：解锁用户
export const unlockUser = (id: string, version: number) => {
  return http.put(`/adminUsers/unlock/${id}/${version}`)
}

// 人事档案信息：删除用户
export const deleteUser = (id: string, version: number) => {
  return http.delete(`/adminUsers/${id}/${version}`)
}

// 人事变动：变动查询
export const searchChange = (id: string, changeType: number) => {
  return http.get(`/adminUserChanges/${id}/${changeType}`)
}

// 人事变动：保存变动
export const saveChange = (data: any) => {
  return http.post(`/adminUserChanges`, { data })
}

// 人事变动：日志列表
export const getArchivesLog = (data: object) => {
  return http.post(`/adminUserChanges/page`, { data })
}

//变动日志列表 变动申请列表直接查  变动日志查审核状态为通过的
export const changeLogList = (data: any) => {
  return http.post(`/adminUserChanges/page`, { data })
}

// 变动申请撤回
export const withdrawnChangeLog = (data: any) => {
  return http.put(`/adminUserChanges/revoke/${data.id}`)
}

//变动审批列表
export const changeApprovalList = (data: any) => {
  return http.post(`/flow/adminUserChanges/page`, { data })
}

//变动审批通过
export const changeApprovalPass = (data: any) => {
  return http.put(`/flow/adminUserChanges/checkAdopt`, { data })
}

//变动审批驳回
export const changeApprovalReject = (data: any) => {
  return http.put(`/flow/adminUserChanges/checkReject`, { data })
}

//人事档案：相关设置-周批次设置-分页数据
export const wageBatchConfigsPage = (data: any) => {
  return http.post(`/wageBatchConfigs/page`, { data })
}

//人事档案：相关设置-周批次设置-删除
export const wageBatchConfigsRecord = (id: any, version: any) => {
  return http.delete(`/wageBatchConfigs/record/${id}/${version}`)
}

//人事档案：相关设置-周批次设置-新增
export const wageBatchConfigsAdd = (data: object) => {
  return http.post(`/wageBatchConfigs`, { data })
}

//人事档案：相关设置-提成规则配置-分页数据
export const wageRuleConfigsPage = (data: object) => {
  return http.post(`/wagePercentageRule/page`, { data })
}

//人事档案：相关设置-提成规则配置-启用
export const wagePercentageRuleEnable = (id, version) => {
  return http.put(`/wagePercentageRule/enable/${id}/${version}`)
}

//人事档案：相关设置-提成规则配置-禁用
export const wagePercentageRuleNo = (id, version) => {
  return http.put(`/wagePercentageRule/disable/${id}/${version}`)
}

//人事档案：相关设置-提成规则配置-查看规则详情
export const pageDataDetail = (id: any) => {
  return http.get(`/wagePercentageRule/${id}`)
}
//人事档案：相关设置-提成规则配置-删除
export const wagePercentageRuleDelete = (id: any, version) => {
  return http.delete(`/wagePercentageRule/${id}/${version}`)
}
//人事档案：相关设置-提成规则配置-新增提成规则
export const wageRuleConfigsAdd = (data: any) => {
  return http.post(`/wagePercentageRule/`, { data })
}
//人事档案：相关设置-提成规则配置-编辑
export const wageRuleConfigsEdit = (id: any, version, data) => {
  return http.put(`/wagePercentageRule/${id}/${version}`, { data })
}
//人事档案：相关设置-提成规则配置-编辑提成规则
export const wageRuleConfigsEditApi = (id: any, data: any) => {
  return http.put(`wageRuleConfigs/${id}`, { data })
}

/**
 * 相关配置-业绩周期-列表
 * @param {object} data
 * @return {*}
 */
export const getPerformanceList = (data: object) => {
  return http.post(`/brokerWageAchievementPeriod/page`, { data })
}

/**
 * 相关配置-业绩周期-根据周期类型查询周期规则
 * @param {object} data
 * @return {*}
 */
export const queryRulesByCycle = (data: object) => {
  return http.post(`/brokerWageAchievementPeriod/rule/echo`, { data })
}

/**
 * 相关配置-业绩周期-获取周期批次起始日期
 *
 */
export const getWeekBatchDate = () => {
  return http.get(`brokerWageAchievementPeriod/getStartDate`)
}

/**
 * 相关配置-业绩周期-删除操作
 *
 * @param {string} id
 * @param {number} version
 * @return {*}
 */
export const deletePerformanceCycle = (id: string, version: number) => {
  return http.delete(`/brokerWageAchievementPeriod/${id}/${version}`)
}

/**
 * 相关配置-业绩周期-创建周期批次
 * @param {object} data
 */
export const createWeekBatch = (data: object) => {
  return http.post(`/brokerWageAchievementPeriod`, { data })
}

/**
 * 相关配置-业绩周期-更新周期批次截止日期
 * @param {object} data
 */
export const updateWeekBatch = (data: object) => {
  return http.put(`/brokerWageAchievementPeriod/editEndDate`, { data })
}

/**
 * 相关配置-业绩周期-创建周期规则
 * @param {object} data
 */
export const createCycleRule = (data: object) => {
  return http.post(`/brokerWageAchievementPeriod/rule/save`, { data })
}

/**
 * 相关配置-结算周期-列表
 * @param {object} data
 * @return {*}
 */
export const getClosePerformanceList = (data: object) => {
  return http.post(`/brokerWageSettlePeriod/page`, { data })
}

/**
 * 相关配置-结算周期-创建周期批次
 * @param {object} data
 */
export const createCloseWeekBatch = (data: object) => {
  return http.post(`/brokerWageSettlePeriod`, { data })
}

/**
 * 相关配置-结算周期-更新创建周期批次截止日期
 * @param {object} data
 */
export const updateCloseWeekBatch = (data: object) => {
  return http.put(`/brokerWageSettlePeriod/editEndDate`, { data })
}

/**
 * 相关配置-结算周期-获取周期批次起始日期
 *
 */
export const getCloseWeekBatchDate = () => {
  return http.get(`/brokerWageSettlePeriod/getStartDate`)
}

/**
 * 相关配置-结算周期-根据周期类型查询周期规则
 * @param {object} data
 * @return {*}
 */
export const queryRulesByCloseCycle = (data: object) => {
  return http.post(`/brokerWageSettlePeriod/rule/echo`, { data })
}

/**
 * 相关配置-结算周期-创建周期规则
 * @param {object} data
 */
export const createCloseCycleRule = (data: object) => {
  return http.post(`/brokerWageSettlePeriod/rule/save`, { data })
}

/**
 * 相关配置-结算周期-删除操作
 *
 * @param {string} id
 * @param {number} version
 * @return {*}
 */
export const deleteClosePerformanceCycle = (id: string, version: number) => {
  return http.delete(`/brokerWageSettlePeriod/${id}/${version}`)
}

/**
 * 相关配置-业绩工资发放条件-查询交易配置信息 TODO:替换接口
 * @param {object} data
 */
export const getGrantConfig = (dealType: number) => {
  return http.get(`/wageGrantCondition/info/${dealType}`)
}

/**
 * 相关配置-业绩工资发放条件-更新交易配置信息 TODO:替换接口
 * @param {object} data
 */
export const updateGrantConfig = (dealType: number, data: object) => {
  return http.post(`wageGrantCondition/save/${dealType}`, { data })
}

/**
 * 查询交易流程节点
 * @param {*} dealType
 * @return {*}
 */
export const grantNodeList = (dealType) => {
  return http.get(`/dealConfigNodes/list/${dealType}`)
}

/**
 * 相关配置-业绩工资发放条件-交易变更记录
 * @param {object} data
 */
export const getGrantChangeHistory = (data: object) => {
  return http.post(`/wageGrantCondition/changeRecordPage`, { data })
}

/**
 * 相关配置-业绩工资发放条件-更新新房交易配置信息 TODO:需替换接口路径
 * @param {object} data
 */
export const updateNewGrantConfig = (data: object) => {
  return new Promise((resolve) => {
    resolve({ code: 200 })
  })
}

/**
 * 相关配置-业绩工资发放条件-新房交易变更记录 TODO:需替换接口路径
 * @param {object} data
 */
export const getNewGrantConfig = () => {
  return new Promise((resolve) => {
    resolve({ code: 200 })
  })
}

/**
 * 相关配置-业绩工资发放条件-新房交易变更记录 TODO:需替换接口路径
 * @param {object} data
 */
export const getNewChangeHistory = () => {
  return new Promise((resolve) => {
    resolve({ code: 200 })
  })
}

/**
 * 相关配置-业绩工资发放条件-获取租赁交易配置信息 TODO:需替换接口路径
 * @param {object} data
 */
export const getRentGrantConfig = () => {
  return new Promise((resolve) => {
    resolve({ code: 200 })
  })
}

/**
 * 相关配置-业绩工资发放条件-更新租房交易配置信息 TODO:需替换接口路径
 * @param {object} data
 */
export const updateRentGrantConfig = (data: object) => {
  return new Promise((resolve) => {
    resolve({ code: 200 })
  })
}

/**
 * 相关配置-业绩工资发放条件-租房交易变更记录 TODO:需替换接口路径
 * @param {object} data
 */
export const getRentChangeHistory = () => {
  return new Promise((resolve) => {
    resolve({ code: 200 })
  })
}

/**
 * 相关配置-业绩工资发放条件-更新金融交易配置信息 TODO:需替换接口路径
 * @param {object} data
 */
export const updateFinancialGrantConfig = (data: object) => {
  return new Promise((resolve) => {
    resolve({ code: 200 })
  })
}

/**
 * 相关配置-业绩工资发放条件-获取金融交易配置信息 TODO:需替换接口路径
 * @param {object} data
 */
export const getFinancialGrantConfig = () => {
  return new Promise((resolve) => {
    resolve({ code: 200 })
  })
}

/**
 * 相关配置-业绩工资发放条件-金融交易变更记录 TODO:需替换接口路径
 * @param {object} data
 */
export const getFinancialChangeHistory = () => {
  return new Promise((resolve) => {
    resolve({ code: 200 })
  })
}

/**
 * 相关配置-业绩工资发放条件-更新非房产交易配置信息 TODO:需替换接口路径
 * @param {object} data
 */
export const updateOtherGrantConfig = (data: object) => {
  return new Promise((resolve) => {
    resolve({ code: 200 })
  })
}

/**
 * 相关配置-业绩工资发放条件-获取非房产交易配置信息 TODO:需替换接口路径
 * @param {object} data
 */
export const getOtherGrantConfig = () => {
  return new Promise((resolve) => {
    resolve({ code: 200 })
  })
}

/**
 * 相关配置-业绩工资发放条件-非房产交易变更记录 TODO:需替换接口路径
 * @param {object} data
 */
export const getOtherChangeHistory = () => {
  return new Promise((resolve) => {
    resolve({ code: 200 })
  })
}

/**
 * 奖励管理-奖励记录
 * @param {object} data
 */
export const getIncentiveList = (data: object) => {
  return http.post(`/brokerWageAwards/record/page`, { data })
}

/**
 * 奖励管理-新增奖励
 * @param {object} data
 */
export const saveAddInventive = (data: object) => {
  return http.post(`/brokerWageAwards/batchSave`, { data })
}

/**
 * 奖励管理-更新奖励
 * @param {string} id
 * @param {number} version
 * @param {object} data
 * @return {*}
 */
export const updateIncentive = (id: string, data: object) => {
  return http.put(`/brokerWageAwards/update/${id}`, { data })
}

/**
 * 奖励管理-撤回奖励
 * @param {object} data
 * @return {*}
 */
export const recallIncentive = (id: string, version: number) => {
  return http.put(`/brokerWageAwards/recall/${id}/${version}`)
}

/**
 * 获取奖励明细
 * @param {string} listId
 */
export const getIncentiveDetail = (id: string) => {
  return http.get(`/brokerWageAwards/${id}`)
}

/**
 * 删除奖励记录
 * @param {string} id
 */
export const deleteIncentive = (id: string, version: number) => {
  return http.delete(`/brokerWageAwards/${id}/${version}`)
}

/**
 * 奖励管理-奖励审核-列表
 * @param {object} data
 */
export const getIncentiveVerifyList = (data: object) => {
  return http.post(`/brokerWageAwards/check/page`, { data })
}

/**
 * 奖励管理-奖励审核-单个奖励审核通过
 * @param {object} data
 */
export const verifyIncentive = (id: string, version: number) => {
  return http.put(`/brokerWageAwards/adopt/${id}/${version}`)
}

/**
 * 奖励管理-奖励审核-批量奖励审核通过
 * @param {object} data
 */
export const batchVerifyIncentive = (data) => {
  return http.put(`/brokerWageAwards/adoptBatch`, { data })
}

/**
 * 罚款管理-罚款记录-列表
 * @param {object} data
 */
export const getPenaltyList = (data: object) => {
  return http.post(`/brokerWageFines/record/page`, { data })
}

/**
 * 导入罚款记录
 *
 * @return {*}
 */
export const uploadPenaltyExcel = () => {
  return new Promise((resolve) => {
    resolve({ code: 200 })
  })
}

/**
 * 新增罚款记录
 * @param {object} data
 * @return {*}
 */
export const savePenalty = (data: object) => {
  return http.post(`/brokerWageFines/batchSave`, { data })
}

/**
 * 更新罚款记录
 * @param {object} data
 * @return {*}
 */
export const updatePenalty = (id: string, data: object) => {
  return http.put(`/brokerWageFines/update/${id}`, { data })
}

/**
 * 更新罚款记录
 * @param {object} data
 * @return {*}
 */
export const getPenaltyDetail = (id: string) => {
  return http.get(`/brokerWageFines/${id}`)
}

/**
 * 批量交款
 * @param {object} data
 * @return {*}
 */
export const batchPenaltyPayment = (data: object) => {
  return http.put(`/brokerWageFines/batchPayment`, { data })
}

/**
 * 撤回罚款
 * @param {object} data
 * @return {*}
 */
export const recallPenalty = (id: string, version: number) => {
  return http.put(`/brokerWageFines/recall/${id}/${version}`)
}

/**
 * 删除罚款
 * @param {object} data
 * @return {*}
 */
export const deletePenalty = (id: string, version: number) => {
  return http.delete(`/brokerWageFines/${id}/${version}`)
}

/**
 * 罚款管理-罚款审核-列表
 * @param {object} data
 */
export const getPenaltyVerifyList = (data: object) => {
  return http.post(`/brokerWageFines/check/page`, { data })
}

/**
 * 罚款审核-通过审批
 * @param {string} id
 * @param {number} version
 * @return {*}
 */
export const verifyPenalty = (id: string, version: number) => {
  return http.put(`/brokerWageFines/adopt/${id}/${version}`)
}

/**
 * 罚款管理-罚款审核-批量通过
 * @param {object} data
 */
export const batchVerifyPenalty = (data: object) => {
  return http.put(`/brokerWageFines/adoptBatch`, { data })
}

/**
 * 罚款管理-交款记录-列表
 * @param {object} data
 */
export const getPenaltyPaymentList = (data: object) => {
  return http.post(`/brokerWagePayments/record/page`, { data })
}

/**
 * 获取交款记录详情
 * @param {string} id
 * @return {*}
 */
export const getPaymentDetail = (id: string) => {
  return http.get(`/brokerWageFines/${id}`)
}

/**
 * 罚款管理-交款记录-撤回
 * @param {object} data
 */
export const recallPaymentRecord = (id: string, version: number) => {
  return http.put(`/brokerWagePayments/recall/${id}/${version}`)
}

/**
 * 罚款管理-交款记录-删除
 * @param {string} id
 * @param {number} version
 * @return {*}
 */
export const deletePaymentRecord = (id: string, version: number) => {
  return http.delete(`/brokerWagePayments/${id}/${version}`)
}

/**
 * 罚款管理-交款记录-更新
 * @param {object} data
 */
export const updatePayment = (id: string, data: object) => {
  return http.put(`/brokerWagePayments/update/${id}`, { data })
}

/**
 * 交款审核-列表
 * @param {object} data
 */
export const getPaymentVerifyList = (data: object) => {
  return http.post(`/brokerWagePayments/check/page`, { data })
}

/**
 * 交款审核-对账成功
 * @param {object} data
 */
export const verifyReconciliation = (id: string, version: number) => {
  return http.put(`/brokerWagePayments/reconciliation/success/${id}/${version}`)
}

/**
 * 交款审核-对账失败
 *
 * @param {object} data
 * @return {*}
 */
export const verifyReconciliationReject = (data: object) => {
  return http.put(`/brokerWagePayments/reconciliation/fail`, { data })
}

// 简历池-分页数据
export const resumePage = (data: object) => {
  return http.post(`/resume/page`, { data })
}
// 简历池-新增
export const resumeAdd = (data: object) => {
  return http.post(`/resume/`, { data })
}
// 简历池-修改状态为正常
export const makeValid = (id, version) => {
  return http.put(`/resume/makeValid/${id}/${version}`)
}
// 简历池-修改状态为失效
export const makeInvalid = (id, version) => {
  return http.put(`/resume/makeInvalid/${id}/${version}`)
}
// 简历池-修改
export const resumeEdit = (id, version, data: object) => {
  return http.put(`/resume/${id}/${version}`, { data })
}
// 简历池-修改查看
export const resumeEditLook = (id) => {
  return http.get(`/resume/${id}`)
}
// 简历池-身份证是否重复校验
export const idCardValid = (idCard) => {
  return http.get(`/resume/idCardValid/${idCard}`)
}
// 简历池-查看联系方式
export const viewLiaison = (resumeId) => {
  return http.put(`/resume/viewLiaison/${resumeId}`)
}
// 简历池-写回访
export const writeFollow = (resumeId, data) => {
  return http.post(`/resume/writeFollow/${resumeId}`, { data })
}
// 简历池-查询回访记录
export const followList = (resumeId) => {
  return http.get(`/resume/follow/list/${resumeId}`)
}
// 简历池-删除
export const resumeDelete = (id, version) => {
  return http.delete(`/resume/${id}/${version}`)
}

// 面试记录-邀请面试
export const interview = (resumeId, data) => {
  return http.post(`/interview/invite/${resumeId}`, { data })
}

// 面试记录-分页数据
export const interviewPage = (data) => {
  return http.post(`/interview/page`, { data })
}

// 面试记录-新增简历附件
export const addAnnex = (resumeId, data) => {
  return http.post(`/resume/addAnnex/${resumeId}`, { data })
}
// 面试记录-人员信息查询
export const writeFollowEcho = (resumeId) => {
  return http.get(`/resume/writeFollowEcho/${resumeId}`)
}
// 面试记录-结束面试
export const finishInterview = (id, version, data) => {
  return http.post(`/interview/finish/${id}/${version}`, { data })
}
