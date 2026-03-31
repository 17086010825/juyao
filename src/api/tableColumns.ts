/*
 * @Description: 表格列表配置项
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-09-26 14:12:37
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2022-11-07 16:30:39
 */
import axios from 'axios'
import { http } from '../utils/http'
import * as mockApi from '@/utils/mock'

// 根据对应枚举获取列表配置项集合
export const getColumnsList = (fieldType: string) => {
  return http.get(`/adminFieldConfigs/${fieldType}`)
}

// 新增配置项
export const addColumns = (data: object) => {
  return new Promise((resolve) => {
    resolve({ code: 200 })
  })
}

// 更新配置项
export const updateColumns = (fieldType: string, list: object) => {
  return http.put(`/adminFieldConfigs/${fieldType}`, {
    data: { updates: list },
  })
}

// 删除配置项
export const deleteColumn = (id: number) => {
  return http.delete(`/adminFieldConfigs/${id}`)
}

// 根据showType获取菜单列表配置项
export const getCurrentColumns = (showType: string) => {
  return http.get(`/commons/shows/${showType}`)
}

// 更新菜单列表配置项
export const updateMenuColumns = (showType: string, data: TableColumnsType[]) => {
  return http.put(`/commons/shows/updateShow/${showType}`, {
    data: { shows: data },
  })
}

// 【公共】根据枚举名称获取枚举内容
export const getEnumsByName = (name: string) => {
  return http.get(`/commons/enums/${name}`)
}

/**
 * 根据枚举项获取枚举内容
 * @param {string} names 逗号分割
 */
export const getEnum = (names: string) => {
  return http.get(`/commons/enums/multiple/${names}`)
}
