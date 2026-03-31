/*
 * @Description: 后台管理-api
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-09-13 13:03:00
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-25 18:15:35
 */
import axios from 'axios'
import { identical } from 'ramda'
import { http } from '../utils/http'
import * as mockApi from '@/utils/mock'
// FIXME: 这块需要统一类型
import type * as MenuType from '@/views/backmanagement/menu/pc/types'

// 当前登录人菜单
export const getAsyncRoutes = (params?: null) => {
  // return mockApi.getAsyncRoutes()
  return http.get('authorizations/pc')
}

// 修改密码
export const updatePassword = (data: object) => {
  return http.put(`/estateAuth/updatePassword`, { data })
}

// PC菜单列表
export const menuList = () => {
  return http.get(`/adminPermissions/trees`)
}

// App菜单列表
export const appMenuList = () => {
  return http.get(`/adminPermissions/app/trees`)
}

// 新增菜单
export const addMenu = (data: object) => {
  return http.post('/adminPermissions', { data })
}

// 新增APP菜单
export const addAppMenu = (data: object) => {
  return http.post('/adminPermissions/app', { data })
}

// 新增子菜单
export const addChildMenu = (data: object) => {
  return http.post('/adminPermissions', { data })
}

// 新增APP子菜单
export const addAppChildMenu = (data: object) => {
  return http.post(`/adminPermissions/app`, { data })
}

// 根据id查询菜单信息
export const getMenuInfo = (id: number) => {
  return http.get(`/adminPermissions/${id}`)
}

// APP: 根据id查询菜单信息
export const getAppMenuInfo = (id: string) => {
  return http.get(`/adminPermissions/app/${id}`)
}

// 修改菜单信息
export const editMenu = (data: MenuType.EditMenu) => {
  return http.put(`/adminPermissions/${data.id}`, { data })
}

// APP: 修改菜单信息
export const editAppMenu = (id: string, data: object) => {
  return http.put(`/adminPermissions/app/${id}`, { data })
}

// PC+APP 删除菜单
export const deleteMenu = (menuId: string, version: number) => {
  return http.delete(`/adminPermissions/${menuId}/${version}`)
}

/**
 * 获取部门列表树
 * @return {*}
 */
export const getDeptTreeList = (data: object) => {
  return http.post(`/adminDepartments/list`, { data })
}

// 新增一级部门
export const addDept = (data: object) => {
  return http.post(`/adminDepartments`, { data })
}

/**
 * 根据部门id查询部门信息
 * @param deptId
 * @returns
 */
export const getDeptInfo = (deptId: string) => {
  return http.get(`/adminDepartments/${deptId}`)
}

/**
 * 更新部门信息
 * @param {string} deptId
 * @param {object} data
 * @return {*}
 */
export const editDept = (deptId: string, data: object) => {
  return http.put(`/adminDepartments/${deptId}`, { data })
}

/**
 *
 * 获取当前部门已选择的用户
 * @param {string} deptId
 * @return {*}
 */
export const checkedDeptUser = (deptId: string) => {
  return http.get(`/commons/users/${deptId}`)
}

/**
 * 获取当前部门成员信息
 * @param {number} deptId
 * @return {*}
 */
export const getDeptMembers = (deptId: number) => {
  return new Promise((resolve) => {
    resolve({ code: 200 })
  })
}

/**
 * 保存当前部门选择的成员信息
 * @param {string} deptId
 * @param {Array<string>} ids
 * @return {*}
 */
export const deptChooseMembers = (deptId: string, ids: Array<string>) => {
  return http.put(`/adminDepartments/saveUsersDept/${deptId}`, {
    data: { userIds: ids },
  })
}

/**
 *获取部门tree
 * @param {number} [id]
 * @return {*}
 */
export const getDeptTreeById = (id?: number) => {
  return new Promise((resolve) => {
    resolve({ code: 200 })
  })
}

/**
 * 获取省市县数据
 * @param {number} id (id:0查询省数据)
 * @return {*}
 */
export const getProvinceListById = (id: number) => {
  return http.get(`/adminAreas/child/${id}`)
}

/**
 * 根据省id查询城市列表
 * @param {number} provinceId
 * @return {*}
 */
export const cityListByProvinceId = (provinceId: number) => {
  return new Promise((resolve) => {
    resolve({ code: 200 })
  })
}

/**
 * 根据城市id查询区列表
 * @param {number} cityId
 * @return {*}
 */
export const areaListByCityId = (cityId: number) => {
  return new Promise((resolve) => {
    resolve({ code: 200 })
  })
}

/**
 * 保存部门移动
 * @param {number} id
 */
export const saveDeptMove = (list: object) => {
  return http.put(`/adminDepartments/moveDepartments`, {
    data: { moveDeptVO: list },
  })
}

// 主营商圈
export const getArea = (id: any) => {
  return http.get(`/adminDepartments/areaVOList/${id}`)
}
// 主营商圈
export const putArea = (id: any, data) => {
  return http.put(`/adminDepartments/area`, { data })
}
/**
 * 删除部门
 * @param {string} id
 */
export const deleteDepartment = (id: string, version: number) => {
  return http.delete(`/adminDepartments/${id}/${version}`)
}

/**
 * 闭店
 * @param {object} data
 */
export const closeStore = (deptId: string, version: number, data) => {
  return http.put(`/adminDepartments/close/${deptId}/${version}`, { data })
}

/**
 * 复开
 * @param {object} data
 */
export const restartStore = (deptId: string, version: number, data: object) => {
  return http.put(`/adminDepartments/reopen/${deptId}/${version}`, { data })
}

/**
 * 获取当前部门下的精耕小区
 * @param {number} deptId
 */
export const getDeptVillage = (deptId: number) => {
  return http.post(`/adminDepartments/queryVillages/${deptId}`)
}

/**
 * 部门分配精耕小区
 * @param {object} data
 */
export const saveDeptVillage = (row: any, data: any) => {
  return http.put(`/adminDepartments/saveVillage/${row.id}`, {
    data: { ...data, version: row.version },
  })
}

/**
 * 后去门店开店复开记录
 * @param {string} deptId
 * @return {*}
 */
export const deptHistoryRecord = (deptId: string) => {
  return http.post(`/adminDepartments/history/${deptId}`)
}

/**
 * 获取角色菜单列表
 * @param {object} data
 */
export const getRoleList = (data: object) => {
  return http.post(`/adminRoles/page`, { data })
}

/**
 * 新增角色
 * @param {object} data
 */
export const addRole = (data: object) => {
  return http.post(`/adminRoles`, { data })
}

/**
 * 根据角色id获取角色信息
 * @param {string} id
 */
export const getRoleInfo = (id: string) => {
  return http.get(`/adminRoles/${id}`)
}

/**
 * 更新角色信息
 * @param {object} data
 */
export const updateRole = (id: string, data: object) => {
  return http.put(`/adminRoles/${id}`, { data })
}

/**
 * 公共接口
 * 查询用户列表
 * @return {*}
 */
export const commonUserList = () => {
  return http.get(`/commons/users`)
}

/**
 * 公共接口
 * 查询用户列表:去掉部门
 * @return {*}
 */
export const commonUserListNotDept = () => {
  return http.get(`/commons/users/department`)
}

/**
 * 获取角色已选择的用户
 * @param {*} roleId
 */
export const checkedRoleUser = (roleId: string) => {
  return http.get(`/adminRoles/assignUser/${roleId}`)
}

/**
 * Pc-根据角色id获取已勾选的菜单集合
 * @param {string} roleId
 * @return {*}
 */
export const getRoleMenuTreeList = (roleId: string) => {
  return http.get(`/adminRoles/assignMenu/${roleId}`)
}

/**
 * App-根据角色id获取已勾选的菜单集合
 * @param {string} roleId
 * @return {*}
 */
export const getAppRoleMenuTreeList = (roleId: string) => {
  return http.get(`/adminRoles/app/assignMenu/${roleId}`)
}

/**
 * PC-角色分配菜单
 * @param {string} roleId
 * @param {*} menuIds
 * @return {*}
 */
export const saveAssignMenu = (roleId: string, data: object) => {
  return http.put(`/adminRoles/saveRolePerm/${roleId}`, {
    data: { rolePerms: data },
  })
}

/**
 * App-角色分配菜单
 * @param {string} roleId
 * @param {*} menuIds
 * @return {*}
 */
export const saveAppAssignMenu = (roleId: string, menuIds: string[]) => {
  return http.put(`/adminRoles/app/saveRolePerm/${roleId}`, {
    data: { perms: menuIds },
  })
}

/**
 * 角色选择成员
 * @param {string} roleId
 * @param {Array<string>} ids
 * @return {*}
 */
export const saveRoleChooseMembers = (roleId: string, ids: Array<string>) => {
  return http.put(`/adminRoles/saveRoleUser/${roleId}`, {
    data: { userIds: ids },
  })
}

/**
 * 删除角色信息
 * @param {string} id
 * @param {number} version
 */
export const deleteRole = (id: string, version: number) => {
  return http.delete(`/adminRoles/${id}/${version}`)
}

/**
 * 获取职务列表
 * @param {object} data
 */
export const getJobList = (data: object) => {
  return http.post(`/adminJobs/page`, { data })
}

/**
 * 获取职务列表不分页
 */
export const getJobListNoPage = () => {
  return http.get(`/adminJobs`)
}

/**
 * 新增职务
 * @param {obj} data
 */
export const saveJob = (data: object) => {
  return http.post(`/adminJobs`, { data })
}

/**
 * 获取职务信息
 * @param {string} jobId
 */
export const getJobInfo = (jobId: string) => {
  return http.get(`/adminJobs/${jobId}`)
}

/**
 * 编辑职务信息
 * @param {*} id
 * @param {object} data
 * @return {*}
 */
export const updateJob = (id, data: object) => {
  return http.put(`/adminJobs/${id}`, { data })
}

/**
 * 获取当前职务已选择的用户
 * @param {*} jobId
 */
export const checkedJobUser = (jobId: string) => {
  return http.get(`/adminJobs/assignUser/${jobId}`)
}

/**
 * 保存职务选择成员
 * @param {string} jobId
 * @param {Array<string>} ids
 * @return {*}
 */
export const saveJobMembers = (jobId: string, ids: Array<string>) => {
  return http.put(`/adminJobs/saveUserJob/${jobId}`, { data: { userIds: ids } })
}

/**
 * 删除职务
 * @param {string} id
 */
export const deleteJob = (id: string, version: number) => {
  return http.delete(`/adminJobs/${id}/${version}`)
}

/**
 * 数据权限列表
 * @param {object} data
 * @return {*}
 */
export const getPermList = (data: object) => {
  return http.post(`/adminDataPerms/page`, { data })
}

/**
 * 新增数据权限
 * @param {obj} data
 * @return {*}
 */
export const savePerm = (data: object) => {
  return http.post(`/adminDataPerms`, { data })
}

/**
 * 获取数据权限信息
 * @param {number} id
 */
export const getPermInfo = (id: string) => {
  return http.get(`/adminDataPerms/${id}`)
}

/**
 * 更新数据权限
 * @param {object} data
 */
export const updatePerm = (id: string, data: object) => {
  return http.put(`/adminDataPerms/${id}`, { data })
}

// PC-分配数据权限-左侧菜单树
export const permMenuTree = (datePermId: string) => {
  return http.get(`/adminDataPerms/permMenu/${datePermId}`)
}

// App-分配数据权限-左侧菜单树
export const appPermMenuTree = (datePermId: string) => {
  return http.get(`/adminDataPerms/app/permMenu/${datePermId}`)
}

// 分配数据权限-右侧部门树
export const permDeptList = () => {
  return http.get(`/adminDataPerms/permDepartment`)
}

// 分配数据权限-右侧商圈树
export const permAreaList = () => {
  return http.get(`/business/commons`)
}

// 分配数据权限-右侧楼盘树
export const permBuildingList = () => {
  return http.get(`/business/commons/newsHouse`)
}

// 分配数据权限-右侧商户列表
export const permCompanyList = () => {
  return http.get(`/business/commons/company`)
}

// App-分配数据-已选择的数据
export const appPermCheckedList = (datePermId: string) => {
  return http.get(`/adminDataPerms/app/assignPermDataPerm/${datePermId}`)
}

// 分配数据-删除
export const deletePerm = (id: string, version: number) => {
  return http.delete(`/adminDataPerms/${id}/${version}`)
}

// PC-保存菜单 分配数据权限
export const saveAssignPerm = (permId: string, data: object) => {
  return http.put(`/adminDataPerms/savePermUserDataPerm/${permId}`, { data })
}

// App-保存菜单 分配数据权限
export const saveAppAssignPerm = (permId: string, data: object) => {
  return http.put(`/adminDataPerms/app/savePermUserDataPerm/${permId}`, {
    data,
  })
}

// 数据权限-获取已选择的成员
export const checkedPermUser = (datePermId: string) => {
  return http.get(`/adminDataPerms/assignUserDataPerm/${datePermId}`)
}

// 树权限-保存选择成员信息
export const savePermChooseMember = (datePermId: string, ids: string[]) => {
  return http.put(`/adminDataPerms/saveUserDataPerm/${datePermId}`, {
    data: { userIds: ids },
  })
}

// 数据字典-列表
export const getDictList = (data: object) => {
  return http.post(`/adminDicDatas/page`, { data })
}

// 获取数据字典详情
export const getDictInfo = (id: string) => {
  return http.get(`/adminDicDatas/${id}`)
}

// 新增数据字典
export const addDict = (data: object) => {
  return http.post(`/adminDicDatas`, { data })
}

// 更新数据字典
export const updateDict = (id: string, data: object) => {
  return http.put(`/adminDicDatas/${id}`, { data })
}

// 删除数据字典
export const deleteDict = (id: string, version: number) => {
  return http.delete(`/adminDicDatas/${id}/${version}`)
}

// 设备管理-列表
export const deviceList = (data: any) => {
  return http.post(`/admin/devices/page/pc`, { data })
}

// 设备管理-通过
export const devicePass = (data: any) => {
  return http.put(`/admin/devices/checkAdopt`, { data })
}

// 设备管理-驳回
export const deviceReject = (data: any) => {
  return http.put(`/admin/devices/checkReject`, { data })
}

// 设备管理-列表
export const deviceDelete = (data: any) => {
  return http.delete(`/admin/devices/${data.id}/${data.version}`, { data })
}

// 表单配置-列表
export const formConfigList = (data: any) => {
  return http.post(`/adminFormConfigs/page`, { data })
}

// 表单配置-初始化 (上线删除)
export const formConfigInitData = () => {
  return http.get(`/adminFormConfigs/init`)
}

// 表单配置-明细列表
export const formConfigDetailList = (id) => {
  return http.get(`/adminFormConfigs/${id}`)
}

// 表单配置-明细列表
export const saveFormConfigDetailList = (id, version, data) => {
  return http.put(`/adminFormConfigs/${id}/${version}`, { data })
}

// 配置-基础配置-列表
export const getBaseConfigList = (data: object) => {
  return http.post(`/adminBasicConfigs/page`, { data })
}

// 配置-基础配置-根据模块类型获取配置信息
export const getAssetsConfigInfo = (type: string) => {
  return http.get(`adminBasicConfigs/type/${type}`)
}

// 基础配置-设置客源合作客
export const saveGuestPartners = (id: string, data: object) => {
  return http.put(`/adminBasicConfigs/guestPartners/${id}`, { data })
}

// 配置-基础配置-设置二手资源配置
export const saveSecondAssetsConfig = (id: string, data: object) => {
  return http.put(`/adminBasicConfigs/resource/${id}`, { data })
}

// 配置-基础配置-设置二手审批配置
export const saveSecondAuditConfig = (id: string, data: object) => {
  return http.put(`/adminBasicConfigs/audit/${id}`, { data })
}

// 配置-基础配置-设置二手议价
export const saveSecondBargainConfig = (id: string, data: object) => {
  return http.put(`/adminBasicConfigs/dicker/${id}`, { data })
}

// 配置-基础配置-设置每日允许房源录入失败最多次数
export const saveSecondEnterConfig = (id: string, data: object) => {
  return http.put(`/adminBasicConfigs/enter/${id}`, { data })
}
// 配置-基础配置-设置待审核房源限制
export const saveSecondAuditIsOpenConfig = (id: string, data: object) => {
  return http.put(`/adminBasicConfigs/check/${id}`, { data })
}
// 配置-基础配置-设置隐号通话
export const saveSecondHiddenTellConfig = (id: string, data: object) => {
  return http.put(`/adminBasicConfigs/hidden/${id}`, { data })
}
// 配置-基础配置-设置跟进
export const saveSecondFollowConfig = (id: string, data: object) => {
  return http.put(`/adminBasicConfigs/follow/${id}`, { data })
}
// 配置-基础配置-设置淘宝量
export const saveSecondTaobaoConfig = (id: string, data: object) => {
  return http.put(`/adminBasicConfigs/taobao/${id}`, { data })
}
// 配置-基础配置-设置开盘量
export const saveSecondOpenConfig = (id: string, data: object) => {
  return http.put(`/adminBasicConfigs/open/${id}`, { data })
}
// 配置-基础配置-查看关键信息
export const saveSecondSeeConfig = (id: string, data: object) => {
  return http.put(`/adminBasicConfigs/crux/${id}`, { data })
}

// 配置-基础配置-设置可拨打电话限制
export const saveSecondCallConfig = (id: string, data: object) => {
  return http.put(`/adminBasicConfigs/call/${id}`, { data })
}
// 配置-基础配置-设置门店精耕小区数量
export const saveStoreConfig = (id: string, data: object) => {
  return http.put(`/adminBasicConfigs/store/${id}`, { data })
}
// 配置-基础配置-设置封盘
export const saveSealingConfig = (id: string, data: object) => {
  return http.put(`/adminBasicConfigs/seal/${id}`, { data })
}
// 配置-基础配置-设置通知撤单
export const saveNoticeConfig = (id: string, data: object) => {
  return http.put(`/adminBasicConfigs/notice/${id}`, { data })
}
// 配置-基础配置-设置置顶
export const saveTopConfig = (id: string, data: object) => {
  return http.put(`/adminBasicConfigs/top/${id}`, { data })
}
// 配置-基础配置-限时/闪卖
export const saveFlashConfig = (id: string, data: object) => {
  return http.put(`/adminBasicConfigs/flash/${id}`, { data })
}
// 配置-基础配置-掉淘宝
export const saveDownTaobaoConfig = (id: string, data: object) => {
  return http.put(`/adminBasicConfigs/down/${id}`, { data })
}

// 配置-隐号管理-列表
export const hiddenNumberList = (data: object) => {
  return http.post(`/yktSources/page`, { data })
}

// 配置-隐号管理-新增隐号
export const addHiddenNumber = (data) => {
  return http.post(`/yktSources?tel=${data.tel}`)
}
// 配置-隐号管理-导入隐号
export const importHiddenNumber = (data: object) => {
  return http.post(`/yktSources/importExcel`, { data })
}
// 配置-隐号管理-绑定隐号
export const bindHiddenNumber = (id, userId) => {
  return http.get(`/yktSources/axBind/${id}/${userId}`)
}
// 配置-隐号管理-取消绑定
export const cancelBindHiddenNumber = (data) => {
  return http.get(`/yktSources/axUnBind/${data.id}`)
}
// 配置-隐号管理-删除
export const delHiddenNumber = (data) => {
  return http.delete(`/yktSources/${data.id}/${data.version}`)
}
// 配置-通话记录-近三个月
export const callLogsThreeMonth = (data) => {
  return http.post(`/yktCallRecords/page`, { data })
}
// 配置-通话记录-全部
export const callLogsAll = (data) => {
  return http.post(`/yktCallRecords/history/page`, { data })
}
// 配置-隐号回拨-近三个月
export const callBackThreeMonth = (data) => {
  return http.post(`/yktCallRecords/pageCall`, { data })
}
// 配置-隐号回拨-全部
export const callBackAll = (data) => {
  return http.post(`/yktCallRecords/history/pageCall`, { data })
}
// 配置-隐号回拨-回拨
export const hiddenNumberCallBack = (data) => {
  return http.get(`/callback/axCallOut/${data.id}`)
}

// 配置-银行管理-银行列表
export const bankList = () => {
  return http.get(`/bankManages/listData`)
}
// 配置-银行管理-保存
export const bankSave = (data) => {
  return http.post(`/bankManages`, { data })
}
// 配置-银行管理-修改
export const bankUpdate = (data) => {
  return http.put(`/bankManages/${data.id}/${data.version}`, { data })
}
// 配置-银行管理-查看
export const bankSee = (data) => {
  return http.get(`/bankManages/${data.id}`)
}
// 配置-银行管理-删除
export const bankDelete = (data) => {
  return http.delete(`/bankManages/${data.id}/${data.version}`, { data })
}

// 配置-银行分支管理-银行列表
export const bankBranchPage = (data) => {
  return http.post(`/bankBranchManages/page`, { data })
}
// 配置-银行分支管理-保存
export const bankBranchSave = (data) => {
  return http.post(`/bankBranchManages`, { data })
}
// 配置-银行分支管理-修改
export const bankBranchUpdate = (data) => {
  return http.put(`/bankBranchManages/${data.id}/${data.version}`, { data })
}
// 配置-银行分支管理-查看
export const bankBranchSee = (data) => {
  return http.get(`/bankBranchManages/${data.id}`)
}
// 配置-银行分支管理-删除
export const bankBranchDelete = (data) => {
  return http.delete(`/bankBranchManages/${data.id}/${data.version}`, { data })
}
// 配置-二手房源淘宝自动清理
export const adminBasicConfigsCleanTaoBao = (id, data) => {
  return http.put(`/adminBasicConfigs/cleanTaoBao/${id}`, { data })
}
// 配置-二手房源开盘
export const adminBasicConfigsOpen = (id, data) => {
  return http.put(`/adminBasicConfigs/open/${id}`, { data })
}
// 配置-房屋图片定位配置
export const adminBasicConfigsImagePosition = (id, data) => {
  return http.put(`/adminBasicConfigs/imagePosition/${id}`, { data })
}
// 配置-商学院
export const adminBasicConfigsSchool = (id, data) => {
  return http.put(`/adminBasicConfigs/collage/manual/${id}`, { data })
}
// 日志-登陆日志
export const adminLoginLog = (data) => {
  return http.post(`/adminLogs/page`, { data })
}
// 日志-强制登出
export const adminLogout = (data) => {
  return http.get(`/adminLogs/${data.id}`)
}
// 日志-强制登出所有
export const adminLogoutAll = () => {
  return http.get(`/adminLogs/all`)
}
// 日志-操作日志
export const adminOperateLog = (data) => {
  return http.post(`/businessLogs/page`, { data })
}
// 日志-操作日志模块查询
export const adminOperateModule = () => {
  return http.get(`/businessLogs/module/listLogModuleA`)
}
// 日志-操作日志一级模块查询
export const adminOperateFirstModule = (data) => {
  return http.get(`/businessLogs/module/listLogModuleB/${data.code}`)
}
// 日志-操作日志类型查询
export const adminOperateModuleType = (data) => {
  return http.get(`/businessLogs/module/listLogType/${data.code}`)
}
// 日志-业务tab页的操作日志
export const businessLog = (data: {
  size: number
  current: number
  businessId: string
}): Promise<IResponse> => {
  return http.post(`/businessLogs/business/page`, { data })
}
// 基础配置-客源-淘宝池
export const saveGuestTaoBaoPondConfig = (id: string, data: object) => {
  return http.put(`/adminBasicConfigs/guestTaoBao/${id}`, { data })
}

// 基础配置-客源-无效池
export const saveGuestInvalidPondConfig = (id: string, data: object) => {
  return http.put(`/adminBasicConfigs/guestInvalid/${id}`, { data })
}
/** 租赁基础配置 */

// 配置-租赁房源淘宝自动清理
export const adminBasicConfigsRentCleanTaoBao = (id, data) => {
  return http.put(`/adminBasicConfigs/lease/cleanTaoBao/${id}`, { data })
}

// 配置-房屋图片定位配置
export const adminBasicConfigsRentImagePosition = (id, data) => {
  return http.put(`/adminBasicConfigs/lease/imagePosition/${id}`, { data })
}
// 配置-基础配置-设置资源配置
export const saveRentAssetsConfig = (id: string, data: object) => {
  return http.put(`/adminBasicConfigs/lease/resource/${id}`, { data })
}

// 配置-基础配置-设置审批配置
export const saveRentAuditConfig = (id: string, data: object) => {
  return http.put(`/adminBasicConfigs/lease/audit/${id}`, { data })
}

// 配置-基础配置-设置每日允许房源录入失败最多次数
export const saveRentEnterConfig = (id: string, data: object) => {
  return http.put(`/adminBasicConfigs/lease/enter/${id}`, { data })
}
// 配置-基础配置-设置待审核房源限制
export const saveRentAuditIsOpenConfig = (id: string, data: object) => {
  return http.put(`/adminBasicConfigs/lease/check/${id}`, { data })
}
// 配置-基础配置-设置隐号通话
export const saveRentHiddenTellConfig = (id: string, data: object) => {
  return http.put(`/adminBasicConfigs/lease/hidden/${id}`, { data })
}
// 配置-基础配置-设置跟进
export const saveRentFollowConfig = (id: string, data: object) => {
  return http.put(`/adminBasicConfigs/lease/follow/${id}`, { data })
}
// 配置-基础配置-设置淘宝量
export const saveRentTaobaoConfig = (id: string, data: object) => {
  return http.put(`/adminBasicConfigs/lease/taobao/${id}`, { data })
}
// 配置-基础配置-设置开盘量
export const saveRentOpenConfig = (id: string, data: object) => {
  return http.put(`/adminBasicConfigs/lease/open/${id}`, { data })
}
// 配置-基础配置-查看关键信息
export const saveRentSeeConfig = (id: string, data: object) => {
  return http.put(`/adminBasicConfigs/lease/crux/${id}`, { data })
}
// 配置-基础配置-设置我租房源关键信息配置
export const saveRentProtectionConfig = (id: string, data: object) => {
  return http.put(`/adminBasicConfigs/lease/protection/${id}`, { data })
}

// 配置-基础配置-设置可拨打电话限制
export const saveRentCallConfig = (id: string, data: object) => {
  return http.put(`/adminBasicConfigs/lease/call/${id}`, { data })
}

// 配置-基础配置-设置封盘
export const saveRentSealingConfig = (id: string, data: object) => {
  return http.put(`/adminBasicConfigs/lease/seal/${id}`, { data })
}
// 配置-基础配置-设置通知撤单
export const saveRentNoticeConfig = (id: string, data: object) => {
  return http.put(`/adminBasicConfigs/lease/notice/${id}`, { data })
}
// 配置-基础配置-设置置顶
export const saveRentTopConfig = (id: string, data: object) => {
  return http.put(`/adminBasicConfigs/lease/top/${id}`, { data })
}

// 配置-基础配置-掉淘宝
export const saveDownRentTaobaoConfig = (id: string, data: object) => {
  return http.put(`/adminBasicConfigs/lease/down/${id}`, { data })
}

// 配置-基础配置-二手交易-最高可收入限制
export const dealHighCost = (id: string, data: object) => {
  return http.put(`/adminBasicConfigs/dealHighCost/${id}`, { data })
}
// 配置-基础配置-二手交易-抵账房
export const dealCreditRoom = (id: string, data: object) => {
  return http.put(`/adminBasicConfigs/dealCreditRoom/${id}`, { data })
}
// 配置-基础配置-二手交易-设置分成规则说明
export const dealShareDescription = (id: string, data: object) => {
  return http.put(`/adminBasicConfigs/dealShareDescription/${id}`, { data })
}
// 配置-基础配置-二手交易-默认分成比例
export const dealShareProportion = (id: string, data: object) => {
  return http.put(`/adminBasicConfigs/dealShareProportion/${id}`, { data })
}
// 配置-基础配置-二手交易-设置合同起草方式
export const dealDraftingMethod = (id: string, data: object) => {
  return http.put(`/adminBasicConfigs/dealDraftingMethod/${id}`, { data })
}
// 配置-辅助模块-通知公告配置
export const noticeConfig = (id: string, data: object) => {
  return http.put(`/adminBasicConfigs/assist/notice/${id}`, { data })
}
// 获取企业信息
export const getCompanyInfo = () => {
  return http.get(`/companies`)
}

// 更新企业信息
export const updateComponyInfo = (data: object) => {
  return http.put(`/companies`, { data })
}

// pc设备审核-列表
export const getDeviceBindingPCList = (data: object) => {
  return http.post(`/admin/devices/page/pc`, { data })
}

// 设备审核-删除
export const deleteBinding = (id: string, version: number) => {
  return http.delete(`/admin/devices/${id}/${version}`)
}

// 设备审核-审核通过
export const verifyBindingPass = (data) => {
  return http.put(`/admin/devices/checkAdopt`, { data })
}

// app设备审核-列表
export const getDeviceBindingAppList = (data: object) => {
  return http.post(`/admin/devices/page/app`, { data })
}

// 登录配置-列表
export const getLoginConfigList = (data: object) => {
  return http.post(`/admin/loginConfigs/page`, { data })
}

// 登录配置-新增白名单
export const saveLoginWhite = (data: object) => {
  return http.post(`/admin/loginConfigs/save`, { data })
}

// 登录配置-变更单个PC账号的登录限制
export const changePcRowRestrict = (
  id: string,
  version: number,
  flagRestrict: number,
) => {
  return http.put(
    `/admin/loginConfigs/down/pc/${id}/${version}/${flagRestrict}`,
  )
}

// 登录配置-变更单个App账号的登录限制
export const changeAppRowRestrict = (
  id: string,
  version: number,
  flagAppRestrict: number,
) => {
  return http.put(
    `/admin/loginConfigs/down/app/${id}/${version}/${flagAppRestrict}`,
  )
}

// 登录配置-删除白名单
export const deleteLoginWhite = (id: string, version: number) => {
  return http.delete(`/admin/loginConfigs/${id}/${version}`)
}

// 登录配置-变更全部pc的登录限制
export const changePcAllRestrict = (flagRestrict: number) => {
  return http.put(`/admin/loginConfigs/top/flagRestrict/${flagRestrict}`)
}

// 登录配置-变更全部app的登录限制
export const changeAppAllRestrict = (flagAppRestrict: number) => {
  return http.put(`/admin/loginConfigs/top/flagAppRestrict/${flagAppRestrict}`)
}

/**
 * 个人中心-获取个人基本信息
 * @return {*}
 */
export const getPersonalInfo = () => {
  return new Promise((resolve) => {
    resolve({ code: 200 })
  })
}

/**
 * 个人中心-获取经纪人积分列表
 * @param {object} data
 * @return {*}
 */
export const getScoreList = (data: object) => {
  return new Promise((resolve) => {
    resolve({ code: 200 })
  })
}

/**
 * 个人中心-经纪人积分明细列表
 * @param {object} data
 * @return {*}
 */
export const getScoreCycleList = (data: object) => {
  return new Promise((resolve) => {
    resolve({ code: 200 })
  })
}

/**
 * 个人中心-商机币列表
 * @param {object} data
 * @return {*}
 */
export const getCoinList = (data: object) => {
  return new Promise((resolve) => {
    resolve({ code: 200 })
  })
}
