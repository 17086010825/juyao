/*
 * @Description:
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-10-28 17:03:50
 * @LastEditors: 吴东宇
 * @LastEditTime: 2022-11-10 15:11:16
 */
import { request } from '@/api/export'

// 审批流程设置分页列表
export const processListPage = (data: object) => {
  return request({
    url: `/WorkflowConfigs/page`,
    method: 'post',
    data,
  })
}

// 审批事项枚举
export const WorkflowConfigsEnum = (code: number | string) => {
  return request({
    url: `/WorkflowConfigs/options`,
    method: 'get',
  })
}

// 更新
export const updateWorkflowConfigs = (id, data, version) => {
  return request({
    url: `/WorkflowConfigs/${id}/${version}`,
    method: 'put',
    data,
  })
}

// 查看/回显
export const getWorkflowConfigs = (id) => {
  return request({
    url: `/WorkflowConfigs/${id}`,
    method: 'get',
  })
}
// 条件枚举
export const conditions = (code) => {
  return request({
    url: `/WorkflowConfigs/conditions/${code}`,
    method: 'get',
  })
}

// 启用
export const iEnable = (id: string, version: unknown) => {
  return request({
    url: `/WorkflowConfigs/enable/${id}/${version}`,
    method: 'put',
  })
}

// 禁用
export const iDisEnable = (id: string, version: unknown) => {
  return request({
    url: `/WorkflowConfigs/disable/${id}/${version}`,
    method: 'put',
  })
}

// 比较关系比较值
// export const iConditionTypes = (type: unknown, typeValue: unknown) => {
//   return request({
//     url: `/WorkflowConfigs/conditionTypes/${type}/${typeValue}`,
//     method: 'get',
//   })
// }
