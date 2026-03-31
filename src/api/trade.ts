// 交易
import * as mockApi from '@/utils/mock'
import Axios from 'axios'
import { http } from '../utils/http'
const h = Axios.create({
  baseURL: 'http://localhost:8083',
})

/**
 * 合同
 */

// 起草合同/新增
export const secondHandContractSave = (data) => {
  // return http.post(`/xxx`, { data })
  return h.post('/secondHandContractSave', data)
}
// 更新合同
export const secondHandContractUpdate = (data) => {
  // return http.post(`/xxx`, { data })
  return h.put(`/secondHandContractUpdate/${data.id}`, data)
}
// 合同详情/回显
export const secondHandContractDetail = (data) => {
  // return http.post(`/xxx`, { data })
  return h.get(`/secondHandContractDetail/${data.id}`)
}

/**
 * 相关配置-合同模板
 */
// 列表
export const templateConfigPage = () => {
  // return http.post(`/xxx`, { data })
  return h.get('/getList')
}
// 详情/回显
export const templateConfigDetail = (row) => {
  return http.get(`/dealConfigTemplates/${row.id}`)
}
// 查询模板枚举内容列表
export const templateConfigEnums = () => {
  return http.get(`/dealConfigTemplates/enums`)
}
// 查询模板内容筛标签
export const templateConfigFiles = () => {
  return http.get(`/dealConfigTemplates/fields`)
}

// 保存
export const templateConfigSave = (data) => {
  return http.post(`/dealConfigTemplates`, { data })
}
// 修改
export const templateConfigUpdate = (data) => {
  return http.put(`/dealConfigTemplates/${data.id}/${data.version}`, { data })
}
// 设置
export const templateConfigSet = (data) => {
  return http.put(`/dealConfigTemplates/setUp/${data.id}/${data.version}`, {
    data,
  })
}
// 删除
export const templateConfigDelete = (data) => {
  return http.delete(`/dealConfigTemplates/${data.id}/${data.version}`)
}
// 交易流程配置-流程-不分页
export const dealConfigFlowsList = (data) => {
  return http.post(`/dealConfigFlows/list`, { data })
}
// 交易流程配置-流程-详情
export const dealConfigFlowsDetail = (id) => {
  return http.get(`/dealConfigFlows/${id}`)
}
// 交易流程配置-流程-保存
export const dealConfigFlowsSave = (data) => {
  return http.post(`/dealConfigFlows`, { data })
}
// 交易流程配置-流程-更新
export const dealConfigFlowsUpdate = (data) => {
  return http.put(`/dealConfigFlows/${data.id}/${data.version}`, { data })
}
// 交易流程配置-流程-删除
export const dealConfigFlowsDelete = (data) => {
  return http.delete(`/dealConfigFlows/${data.id}/${data.version}`)
}
// 交易流程配置-流程-启用
export const dealConfigFlowsEnable = (data) => {
  return http.put(`/dealConfigFlows/enable/${data.id}/${data.version}`)
}
// 交易流程配置-流程-禁用
export const dealConfigFlowsDisable = (data) => {
  return http.put(`/dealConfigFlows/disable/${data.id}/${data.version}`)
}
// 交易流程配置-流程-查看流程配置明细
export const dealConfigFlowsSee = (id) => {
  return http.get(`/dealConfigFlows/detail/${id}`)
}
// 交易流程配置-流程-保存流程配置
export const dealConfigFlowsSeeSave = (id, data) => {
  return http.post(`/dealConfigFlows/detail/save/${id}`, { data })
}

//

// 交易流程配置-节点-不分页
export const dealConfigNodesList = (data) => {
  return http.post(`/dealConfigNodes/list`, { data })
}
// 交易流程配置-节点-详情
export const dealConfigNodesDetail = (id) => {
  return http.get(`/dealConfigNodes/${id}`)
}
// 交易流程配置-节点-保存
export const dealConfigNodesSave = (data) => {
  return http.post(`/dealConfigNodes`, { data })
}
// 交易流程配置-节点-更新
export const dealConfigNodesUpdate = (data) => {
  return http.put(`/dealConfigNodes/${data.id}/${data.version}`, { data })
}
// 交易流程配置-节点-启用
export const dealConfigNodesEnable = (data) => {
  return http.put(`/dealConfigNodes/enable/${data.id}/${data.version}`)
}
// 交易流程配置-节点-禁用
export const dealConfigNodesDisable = (data) => {
  return http.put(`/dealConfigNodes/disable/${data.id}/${data.version}`)
}

// 二手交易-分页
export const dealSecondsPage = (data) => {
  return http.post(`dealSeconds/page`, { data })
}
// 相关配置-项目明细-不分页
export const dealConfigProjectsPage = (data) => {
  return http.post(`dealConfigProjects/list`, { data })
}
// 相关配置-项目明细-保存
export const dealConfigProjectsSave = (data) => {
  return http.post(`dealConfigProjects`, { data })
}
// 相关配置-项目明细-详情
export const dealConfigProjectsSee = (id) => {
  return http.get(`dealConfigProjects/${id}`)
}
// 相关配置-项目明细-更新
export const dealConfigProjectsUpdate = (data) => {
  return http.put(`dealConfigProjects/${data.id}/${data.version}`, { data })
}
// 相关配置-项目明细-启用
export const dealConfigProjectEnable = (data) => {
  return http.put(`dealConfigProjects/enable/${data.id}/${data.version}`, {
    data,
  })
}
// 相关配置-项目明细-禁用
export const dealConfigProjectDisable = (data) => {
  return http.put(`dealConfigProjects/disable/${data.id}/${data.version}`, {
    data,
  })
}

// 相关配置-陪签人-分页
export const dealConfigSignsPage = (data) => {
  return http.post(`dealConfigSigns/page`, { data })
}

// 相关配置-陪签人-保存
export const dealConfigSignsSave = (data) => {
  return http.post(`dealConfigSigns`, { data })
}
// 相关配置-陪签人-详情
export const dealConfigSignssSee = (id) => {
  return http.get(`dealConfigSigns/${id}`)
}
// 相关配置-陪签人-更新
export const dealConfigSignsUpdate = (data) => {
  return http.put(`dealConfigSigns/${data.id}/${data.version}`, { data })
}
// 相关配置-陪签人-启用
export const dealConfigSignsEnable = (data) => {
  return http.put(`dealConfigSigns/enable/${data.id}/${data.version}`, { data })
}
// 相关配置-陪签人-禁用
export const dealConfigSignsDisable = (data) => {
  return http.put(`dealConfigSigns/disable/${data.id}/${data.version}`, {
    data,
  })
}

// 相关配置-陪签人-配置陪签人是否开启
export const dealConfigSignsSetDealSignConfig = (data) => {
  return http.put(`dealConfigSigns/setDealSignConfig`, { data })
}
// 相关配置-陪签人-查看陪签人是否开启
export const dealConfigSignsGetDealSignConfig = () => {
  return http.get(`dealConfigSigns/getDealSignConfig`)
}
/**
 * @desc 办件情况
 */
// 相关配置-办件情况-不分页
export const dealConfigHandlerConditionsList = () => {
  return http.post(`dealConfigHandlerConditions/list`)
}
// 相关配置-办件情况-保存
export const dealConfigHandlerConditionsSave = (data) => {
  return http.post(`dealConfigHandlerConditions`, { data })
}
// 相关配置-办件情况-更新
export const dealConfigHandlerConditionsUpdate = (data) => {
  return http.put(`dealConfigHandlerConditions/${data.id}/${data.version}`, {
    data,
  })
}
// 相关配置-办件情况-详情
export const dealConfigHandlerConditionsSee = (id) => {
  return http.get(`dealConfigHandlerConditions/${id}`)
}
// 相关配置-办件情况-启用
export const dealConfigHandlerConditionsEnable = (data) => {
  return http.put(
    `dealConfigHandlerConditions/enable/${data.id}/${data.version}`,
    { data },
  )
}
// 相关配置-办件情况-禁用
export const dealConfigHandlerConditionsDisable = (data) => {
  return http.put(
    `dealConfigHandlerConditions/disable/${data.id}/${data.version}`,
    { data },
  )
}
// 相关配置-办件情况-返显配置可生成的单据
export const getDealConfigHandlerConditionDetailSee = (id) => {
  return http.get(
    `dealConfigHandlerConditions/getDealConfigHandlerConditionDetail/${id}`,
  )
}
// 相关配置-办件情况-配置可生成的单据
export const saveDealConfigHandlerConditionDetail = (data) => {
  return http.post(
    `dealConfigHandlerConditions/saveDealConfigHandlerConditionDetail`,
    { data },
  )
}
// 相关配置-办件情况-配置办件情况二手交易，金融交易是否开启配置
export const setDealConfigHandlerConditionConfig = (data) => {
  return http.put(
    `dealConfigHandlerConditions/setDealConfigHandlerConditionConfig`,
    { data },
  )
}
// 相关配置-办件情况-获取办件情况二手交易，金融交易是否开启配置
export const getDealConfigHandlerConditionConfig = () => {
  return http.get(
    `dealConfigHandlerConditions/getDealConfigHandlerConditionConfig`,
  )
}
