
/*
 * @Author: sunye
 * @Date: 2022-09-06 14:07:36
 * @LastEditors: sunye
 * @LastEditTime: 2023-04-25 20:40:58
 * @Description: 数据统计
 */
import axios from 'axios'
import { http } from '../utils/http'


/**
 部门首页-头部
 */
export const deptHomeTop = (deptId) => {
  return http.get(`/statistic/deptHome/top/${deptId}`)
}
/**
 部门首页-近半年业绩
 */
export const halfYearPerformance = (deptId) => {
  return http.get(`/statistic/deptHome/halfYearPerformance/${deptId}`)
}
/**
 部门首页-获取部门月份业绩数据
 */
export const monthPerformance = (data) => {
  return http.post(`/statistic/deptHome/monthPerformance`, { data })
}



/**
 查询大区（公共）
 */
export const personnelZones = (data) => {
  return http.post(`/statistic/personnel/zones`, { data })
}

/**
 查询家族（公共）
 */
export const families = (data) => {
  return http.post(`/statistic/personnel/families`, { data })
}


/**
 人事管理-招聘渠道列表
 */
export const channelsList = (data) => {
  return http.post(`/statistic/personnel/channels`, { data })
}


/**
 人事管理-人事档案战区列表 战区列表
 */
export const warZoneList = (data) => {
  return http.post(`/statistic/personnel/pageZones`, { data })
}
/**
 人事管理-人事档案-战区列表数据 部门（子级）
 */
export const listZoneDepts = (data) => {
  return http.post(`/statistic/personnel/listZoneDepts`, { data })
}
/**
 人事管理-人事档案-战区列表数据 人员（子级）
 */
export const deptUsers = (data) => {
  return http.post(`/statistic/personnel/deptUsers`, { data })
}
/**
 人事管理-人事档案-家族列表数据 家族
 */
export const pageFamilies = (data) => {
  return http.post(`/statistic/personnel/pageFamilies`, { data })
}
/**
 人事管理-人事档案-家族列表数据 部门
 */
export const listFamilyDepts = (data) => {
  return http.post(`/statistic/personnel/listFamilyDepts`, { data })
}
/**
 人事管理-人事档案部门列表数据 部门
 */
export const pageDepts = (data) => {
  return http.post(`/statistic/personnel/pageDepts`, { data })
}



/**
 人事管理-岗位学历-岗位数组
 */
export const jobsList = () => {
  return http.get(`/statistic/personnel/jobs`)
}
/**
 人事管理-岗位学历-列表
 */
export const educationsList = (data) => {
  return http.post(`/statistic/personnel/educations`, { data })
}



/**
 交易信息-业绩统计-区域型业绩-战区列表
 */
export const areaZoneList = (data) => {
  return http.post(`/statistic/regional/performance/zone/list`, { data })
}
/**
 交易信息-业绩统计-区域型业绩-战区列表下子列表
 */
export const areaZoneChildren = (data) => {
  return http.post(`/statistic/regional/performance/zone/children`, { data })
}
/**
 交易信息-业绩统计-区域型业绩-战区列表下部门人员
 */
export const areaDeptUser = (data) => {
  return http.post(`/statistic/regional/performance/dept/users`, { data })
}
/**
 交易信息-业绩统计-区域型业绩-查看详情
 */
export const performanceDetail = (data) => {
  return http.post(`/statistic/regional/performance/detail`, { data })
}
/**
 交易信息-业绩统计-区域型业绩-集群
 */
export const familyList = (data) => {
  return http.post(`/statistic/regional/performance/family/list`, { data })
}
/**
 交易信息-业绩统计-区域型业绩-集群子列表
 */
export const familyChildren = (data) => {
  return http.post(`/statistic/regional/performance/family/children`, { data })
}
/**
 交易信息-业绩统计-区域型业绩-部门列表
 */
export const deptList = (data) => {
  return http.post(`/statistic/regional/performance/dept/list`, { data })
}
/**
 交易信息-业绩统计-区域型业绩-个人列表
 */
export const userList = (data) => {
  return http.post(`/statistic/regional/performance/user/list`, { data })
}



/**
 交易信息-业绩统计-年业绩-大区列表
 */
export const yearList = (data) => {
  return http.post(`/statistic/year/performance/zone/list`, { data })
}
/**
 交易信息-业绩统计-年业绩-大区子级列表
 */
export const yearChildrenList = (data) => {
  return http.post(`/statistic/year/performance/zone/children`, { data })
}
/**
 交易信息-业绩统计-年业绩-大区部门下人员
 */
export const yearUsersList = (data) => {
  return http.post(`/statistic/year/performance/dept/users`, { data })
}
/**
 交易信息-业绩统计-年业绩-家族列表
 */
export const yearFamilyList = (data) => {
  return http.post(`/statistic/year/performance/family/list`, { data })
}
/**
 交易信息-业绩统计-年业绩-家族列表子级
 */
export const yearFamilyChildrenList = (data) => {
  return http.post(`/statistic/year/performance/family/children`, { data })
}
/**
 交易信息-业绩统计-年业绩-家族部门下人员
 */
export const yearFamilyDeptUsers = (data) => {
  return http.post(`/statistic/year/performance/dept/users`, { data })
}
/**
 交易信息-业绩统计-年业绩-部门列表
 */
export const yearFamilyDeptList = (data) => {
  return http.post(`/statistic/year/performance/dept/list`, { data })
}
/**
 交易信息-业绩统计-年业绩-个人列表
 */
export const yearFamilyUserList = (data) => {
  return http.post(`/statistic/year/performance/user/list`, { data })
}


/**
 交易信息-业绩统计-实收款业绩-详情
 */
export const yearPerformanceDetail = (data) => {
  return http.post(`/statistic/actual/performance/detail`, { data })
}
/**
 交易信息-业绩统计-实收款业绩-大区列表
 */
export const yearPerformanceZoneList = (data) => {
  return http.post(`/statistic/actual/performance/zone/list`, { data })
}
/**
 交易信息-业绩统计-实收款业绩-大区列表子级
 */
export const yearPerformanceZoneChildrenList = (data) => {
  return http.post(`/statistic/actual/performance/zone/children`, { data })
}
/**
 交易信息-业绩统计-实收款业绩-部门下人员
 */
export const yearPerformanceZoneDeptUser = (data) => {
  return http.post(`/statistic/actual/performance/dept/users`, { data })
}
/**
 交易信息-业绩统计-实收款业绩-集群列表
 */
export const yearPerformanceFamilyList = (data) => {
  return http.post(`/statistic/actual/performance/family/list`, { data })
}
/**
 交易信息-业绩统计-实收款业绩-集群列表子级
 */
export const yearPerformanceFamilyChildren = (data) => {
  return http.post(`/statistic/actual/performance/family/children`, { data })
}
/**
 交易信息-业绩统计-实收款业绩-部门列表
 */
export const yearPerformanceDeptList = (data) => {
  return http.post(`/statistic/actual/performance/dept/list`, { data })
}
/**
 交易信息-业绩统计-实收款业绩-个人列表
 */
export const yearPerformanceUserList = (data) => {
  return http.post(`/statistic/actual/performance/user/list`, { data })
}



/**
 交易信息-业绩统计-已收款业绩-大区列表
 */
export const perAlreadyList = (data) => {
  return http.post(`/statistic/already/performance/zone/list`, { data })
}

/**
 交易信息-业绩统计-已收款业绩-个人子级列表
 */
export const perAlreadyChildren = (data) => {
  return http.post(`/statistic/already/performance/zone/children`, { data })
}
/**
 交易信息-业绩统计-已收款业绩-部门下人员
 */
export const perAlreadyDeptUsers = (data) => {
  return http.post(`/statistic/already/performance/dept/users`, { data })
}
/**
 交易信息-业绩统计-已收款业绩-家族列表
 */
export const perAlreadyFamilyList = (data) => {
  return http.post(`/statistic/already/performance/family/list`, { data })
}
/**
 交易信息-业绩统计-已收款业绩-家族子级列表
 */
export const perAlreadyFamilyChildren = (data) => {
  return http.post(`/statistic/already/performance/family/children`, { data })
}
/**
 交易信息-业绩统计-已收款业绩-家族子级列表
 */
export const perAlreadyUserList = (data) => {
  return http.post(`/statistic/already/performance/user/list`, { data })
}


/**
 交易信息-业绩统计-二手房买卖费率-详情
 */
export const rateDetail = (data) => {
  return http.post(`/statistic/second/rate/detail`, { data })
}
/**
 交易信息-业绩统计-二手房买卖费率-大区列表
 */
export const rateZoneList = (data) => {
  return http.post(`/statistic/second/rate/zone/list`, { data })
}
/**
 交易信息-业绩统计-二手房买卖费率-大区子级列表
 */
export const rateZoneChildren = (data) => {
  return http.post(`/statistic/second/rate/zone/children`, { data })
}
/**
 交易信息-业绩统计-二手房买卖费率-部门下人员
 */
export const rateZoneDeptUsers = (data) => {
  return http.post(`/statistic/second/rate/dept/users`, { data })
}
/**
 交易信息-业绩统计-二手房买卖费率-集群列表
 */
export const rateFamily = (data) => {
  return http.post(`/statistic/second/rate/family/list`, { data })
}
/**
 交易信息-业绩统计-二手房买卖费率-集群子级列表
 */
export const rateFamilyChildren = (data) => {
  return http.post(`/statistic/second/rate/family/children`, { data })
}
/**
 交易信息-业绩统计-二手房买卖费率-部门列表
 */
export const rateDeptList = (data) => {
  return http.post(`/statistic/second/rate/dept/list`, { data })
}
/**
 交易信息-业绩统计-二手房买卖费率-个人列表
 */
export const rateUserList = (data) => {
  return http.post(`/statistic/second/rate/user/list`, { data })
}


/**
 房客源统计-内网增客/增房量，收钥匙量（公共）-详情
 */
export const keyNumberForPersonListByDeptId = (data) => {
  return http.post(`/statistic/collectKey/keyNumberForPersonListByDeptId`, { data })
}
/**
 房客源统计-内网增客/增房量，收钥匙量（公共）-大区列表
 */
export const keyNumberZoneList = (data) => {
  return http.post(`/statistic/collectKey/keyNumberZoneList`, { data })
}
/**
 房客源统计-内网增客/增房量，收钥匙量（公共）-大区列表下部门
 */
export const keyNumberZoneListDept = (data) => {
  return http.post(`/statistic/collectKey/keyNumberZoneListDept`, { data })
}
/**
 房客源统计-内网增客/增房量，收钥匙量（公共）-部门下人员信息
 */
export const keyNumberDetail = (data) => {
  return http.post(`/statistic/collectKey/keyNumberDetail`, { data })
}
/**
 房客源统计-内网增客/增房量，收钥匙量（公共）-集群列表
 */
export const keyNumberFamilyList = (data) => {
  return http.post(`/statistic/collectKey/keyNumberFamilyList`, { data })
}
/**
 房客源统计-内网增客/增房量，收钥匙量（公共）-集群子级列表
 */
export const keyNumberFamilyDeptList = (data) => {
  return http.post(`/statistic/collectKey/keyNumberFamilyDeptList`, { data })
}
/**
 房客源统计-内网增客/增房量，收钥匙量（公共）-部门列表
 */
export const keyNumberDept = (data) => {
  return http.post(`/statistic/collectKey/keyNumberDept`, { data })
}
/**
 房客源统计-内网增客/增房量，收钥匙量（公共）-个人列表
 */
export const keyNumber = (data) => {
  return http.post(`/statistic/collectKey/keyNumber`, { data })
}
