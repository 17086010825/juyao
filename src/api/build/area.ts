/*
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-10-08 14:50:48
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2023-01-04 18:26:07
 * @FilePath: \juyao-platform\src\api\build\area.ts
 * @Description: 楼盘字典-小区列表
 */
import { http } from '../../utils/http'

const request = async (options): Promise<any> => {
  const res = await http.request(options.method, options.url, {
    params: options.params,
    data: options.data,
  })
  return res
}

// 根据行政区code查片区
export const dicAreaList = (obj) => {
  return request({
    url: `/dicArea/list`,
    method: 'post',
    data: obj
  })
}

// 根据用户id和大区code查询所负责的商圈集合
export const datalistMyByRegion = (params) => {
  return request({
    url: `/dicArea/datalistMyByRegion`,
    method: 'get',
    params
  })
}

// 根据id查询负责区域行政区code查片区
export const getMyRegionList = (params) => {
  return request({
    url: `/dicRegion/getMyRegionList`,
    method: 'get',
    params
  })
}

// 行政区列表
export const dicRegionList = () => {
  return request({
    url: `/dicRegion/list`,
    method: 'post'
  })
}

// 行政区坐标修改
export const dicRegionSavePosition = (obj) => {
  return request({
    url: `/dicRegion/savePosition`,
    method: 'put',
    data: obj
  })
}
// 新增片区
export const dicAreaAdd = (obj) => {
  return request({
    url: `/dicArea/add`,
    method: 'post',
    data: obj
  })
}
// 修改片区
export const dicAreaUpdate = (obj) => {
  return request({
    url: `/dicArea/update`,
    method: 'put',
    data: obj
  })
}
// 片区坐标修改
export const dicAreaSavePosition = (obj) => {
  return request({
    url: `/dicArea/savePosition`,
    method: 'put',
    data: obj
  })
}
// 根据id删除对象
export const dicAreaDelete = (id) => {
  return request({
    url: `/dicArea/delete/${id}`,
    method: 'delete'
  })
}
// 根据行政区id查片区
export const dataListByRegion = (codeRegion) => {
  return request({
    url: `/dicArea/dataListByRegion/${codeRegion}`,
    method: 'get'
  })
}
// 小区列表
export const dicVillageList = (obj) => {
  return request({
    // url: `/dicVillage/list`,
    url: `/optimizeVillage/list`,
    method: 'post',
    data: obj
  })
}
// 新增小区
export const dicVillageAdd = (obj) => {
  return request({
    url: `/optimizeVillage/addVillage`,
    method: 'post',
    data: obj,
    timeout: 1000 * 60 * 30
  })
}
// 修改小区

export const dicVillageUpdate = (obj) => {
  return request({
    url: `/optimizeVillage/update`,
    method: 'post',
    data: obj,
    timeout: 1000 * 60 * 30
  })
}

// 修改小区坐标

export const settingCoord = (obj) => {
  return request({
    url: `/optimizeVillage/settingCoord`,
    method: 'post',
    data: obj,
    timeout: 1000 * 60 * 30
  })
}
// 删除小区
export const dicVillageDelete = (codeVillage) => {
  return request({
    url: `/optimizeVillage/delete/${codeVillage}`,
    method: 'delete'
  })
}
// 开启-关闭座栋规则
export const uploadFlagOpenTung = (data) => {
  return request({
    url: `/optimizeVillage/uploadFlagOpenTung`,
    method: 'put',
    data
  })
}

// 小区合并
export const villageMerge = (code, codeNew) => {
  return request({
    url: `/dicVillage/villageMerge/${code}/${codeNew}`,
    method: 'put'
  })
}

// 新增座栋
export const dicTungSaveTung = (obj) => {
  return request({
    url: `/optimizeTung/addTung`,
    method: 'post',
    data: obj
  })
}
// 新增座栋(批量)
export const dicTungSaveTungList = (obj) => {
  return request({
    url: `/optimizeTung/addTungList`,
    method: 'post',
    data: obj,
    timeout: 1000 * 60 * 30
  })
}
// 座栋列表
export const dicTungLList = (obj) => {
  return request({
    url: `/optimizeTung/list`,
    method: 'post',
    data: obj
  })
}
// 座栋开启同步
export const optimizeTungSynType = (obj) => {
  return request({
    url: `/optimizeTung/synType`,
    method: 'post',
    data: obj
  })
}
// 根据座栋查单元
export const dicUnitLList = (obj) => {
  return request({
    url: `/dicUnit/list`,
    method: 'post',
    data: obj
  })
}

// 根据座栋编码删除 座栋、单元、房屋信息
export const dicTungDelete = (id, villageName) => {
  return request({
    url: `/optimizeTung/delete/${id}/${villageName}`,
    method: 'delete'
  })
}
// 修改座栋信息
export const dicTungEditTung = (obj) => {
  return request({
    url: `/optimizeTung/editTung`,
    method: 'put',
    data: obj
  })
}

// 修改单元
export const dicUnitEditUnit = (obj) => {
  return request({
    url: `/optimizeUnit/editUnit`,
    method: 'post',
    data: obj
  })
}
// 删除单元信息
export const dicUnitDelete = (id) => {
  return request({
    url: `/optimizeUnit/delete/${id}`,
    method: 'delete'
  })
}
// 查看座栋,单元(销控里有)
export const queryTungAndUnit = (params) => {
  return request({
    url: `/optimizeTung/queryTungAndUnit`,
    method: 'get',
    params
  })
}
// 根据单元查房号
export const queryHouseAndHousing = (codeUnit) => {
  return request({
    url: `/dicTung/queryHouseAndHousing/${codeUnit}`,
    method: 'get'
  })
}
// 获取房号
export const listAllNum = (unitCode) => {
  return request({
    url: `/dicHouse/listAll/${unitCode}`,
    method: 'get'
  })
}
// 保存房号
export const dicHouseUpdate = (obj) => {
  return request({
    url: `/dicHouse/update`,
    method: 'put',
    data: obj
  })
}
// 上传删除图片
export const uploadButton = (obj) => {
  return request({
    url: `/optimizeVillage/operationVillageImage`,
    method: 'post',
    data: obj
  })
}
// 获取小区图片
export const getVillageImg = (code, type) => {
  return request({
    url: `/dicVillage/getVillageImg/${code}/${type}`,
    method: 'get'
  })
}

// 小区详情
export const getVillageQueryDetail = (code) => {
  return request({
    url: `/optimizeVillage/queryDetail/${code}`,
    method: 'get'
  })
}

// 座栋保存坐标
export const dicTungUpdatePosition = (obj) => {
  return request({
    url: `/optimizeTung/addPosition`,
    method: 'post',
    data: obj
  })
}

// 折线图
export const queryStatistical = (codeVillage, flagDate) => {
  return request({
    url: `dicVillage/queryStatistical/${codeVillage}/${flagDate}`,
    method: 'get'
  })
}

// 修改每户详情 PUT
export const updateHouseInfo = (obj) => {
  return request({
    url: `dicHouse/updateHouseInfo`,
    method: 'put',
    data: obj
  })
}

// 根据小区查询座栋信息
export const queryTungXy = (codeVillage) => {
  return request({
    url: `dicTung/queryTung/${codeVillage}`,
    method: 'get'
  })
}

// 导出小区信息
export const dicVillageExcel = (obj) => {
  return request({
    url: `/optimizeVillage/excel`,
    method: 'post',
    data: obj,
    responseType: 'blob'
  })
}

