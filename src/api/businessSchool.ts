/*
 * @Author: sunye 1296890136@qq.com
 * @Date: 2022-09-05 13:25:30
 * @LastEditors: sunye
 * @LastEditTime: 2023-03-29 10:07:32
 * @FilePath: \juyao-business\src\api\businessSchool.ts
 * @Description: 这是默认设置,请设置`customMade`, 打开koroFileHeader查看配置 进行设置: https://github.com/OBKoro1/koro1FileHeader/wiki/%E9%85%8D%E7%BD%AE
 */
import { http } from '../utils/http'
import type { Res } from './types'
// 视频素材管理
// 视频素材分页查询
export const collegeVideoList = (data: object) => {
  return http.post(`/collegeVideos/page`, { data })
}
// 删除
export const collegeVideoBatchDelete = (data: any) => {
  return http.delete(`/collegeVideos/${data.id}/${data.version}`)
}
// 批量删除
export const collegeVideoBatchAllDelete = (data: object) => {
  return http.delete(`/collegeVideos/batch`, { data })
}
// 新增
export const collegeVideoSave = (data: object) => {
  return http.post(`/collegeVideos`, { data })
}
// 更新
export const collegeVideoEdit = (data: any) => {
  return http.put(`/collegeVideos/${data.id}/${data.version}`, { data })
}
// 回显数据
export const getCollegeVideo = (data: any) => {
  return http.get(`/collegeVideos/echo/${data.id}`)
}
// 更换视频源
export const collegeVideoReplace = (data: any) => {
  return http.post(`/collegeVideos/${data.id}/${data.version}`, { data }, { timeout: 1000 * 60 * 60 * 2 })
}
// 上传视频地址
export const fileUpload = (data: object) => {
  // { baseURL: process.env.VUE_APP_BASE_API.indexOf('api.hezhongfangchan.com') !== -1 ? 'http://139.215.226.58:8084' : 'http://39.96.75.98:8088' }
  return http.post(`/college/uploadVideo`, { data }, { baseURL: 'http://39.96.75.98:8088' })
}

// ========================================================
// 课程分类
// 主模块
export function collegeModuleEnumList(): Promise<any> {
  return http.get(`/collegeModules/list`)
}

// 管理模块列表
export function collegeModuleList(): Promise<Res> {
  return http.get(`/collegeModules/list`)
}
// 管理模块新增保存 collegeModule:save, 新增主类的时候parentId 传0,新增下级的时候parentId传上级的id
export function collegeModuleSave(data): Promise<Res> {
  return http.post(`/collegeModules/`, {
    data,
  })
}
// 管理模块删除
export function collegeModuleDelete(params) {
  return http.delete(`/collegeModules/${params.id}/${params.version}`)
}
// 管理模块修改
export function collegeModuleEdit(data) {
  return http.put(`/collegeModules/${data.id}/${data.version}`, { data })
}
// 管理模块修改回显
export function collegeModuleGetEditEcho(params) {
  return http.get(`/collegeModules/${params.id}`)
}

// ========================================================
// 轮播图
// 列表查询
export function collegeBannerList(): Promise<Res> {
  return <any>http.get(`/collegeBanners/list`)
}
// 新增
export function collegeBannerSave(data): Promise<Res> {
  return http.post(`/collegeBanners`, { data })
}
// 删除
export function collegeBannerDelete(data): Promise<Res> {
  return http.delete(`/collegeBanners/${data.id}/${data.version}`)
}
// 启用
export function collegeBannerEnable(data): Promise<Res> {
  return http.put(`/collegeBanners/enable/${data.id}/${data.version}`)
}
// 禁用
export function collegeBannerDisable(data): Promise<Res> {
  return http.put(`/collegeBanners/disable/${data.id}/${data.version}`)
}
// 修改回显
export function collegeBannerGetEditEcho(data): Promise<Res> {
  return http.get(`/collegeBanners/${data.id}`)
}
// 修改保存
export function collegeBannerEdit(data): Promise<Res> {
  return http.put(`/collegeBanners/${data.id}/${data.version}`, { data })
}
// 上移下移
export function collegeBannerMove(data): Promise<Res> {
  return http.put(`/collegeBanners/move`, { data })
}
// 课程列表
export function collegeCoursesList(): Promise<Res> {
  return http.get(`/collegeCourses/list`)
}

// ============================================
// 课程管理
// 分页查询
export function courseManagementList(data) {
  return http.post(`/collegeCourses/page`, {
    data,
  })
}
// 职位列表
export function staffJobList() {
  return http.get(`/staffJob/list`)
}

// 课节选择列表
export function courseManagementVideos() {
  return http.get(`/collegeCourses/videos`)
}

// 课程列表修改反显
export function courseManagementEditShow(params) {
  return http.get(`/collegeCourses/${params.id}`)
}

// 新增
export function courseManagementAdd(data) {
  return http.post(`/collegeCourses`, { data })
}
// 更新
export function courseManagementUpdate(data) {
  return http.put(`/collegeCourses/${data.id}/${data.version}`, { data })
}
//上架
export function courseManagementPutUp(data) {
  return http.put(`/collegeCourses/putUp/${data.id}/${data.version}`)
}
// 下架
export function courseManagementPutDown(data) {
  return http.put(`/collegeCourses/putDown/${data.id}/${data.version}`)
}
// 热推
export function courseManagementHot(data) {
  return http.put(`/collegeCourses/hot/${data.id}/${data.version}`)
}
// 取消热推
export function courseManagementCancelHot(data) {
  return http.put(`/collegeCourses/cancelHot/${data.id}/${data.version}`)
}
// 删除
export function courseManagementDelete(data) {
  return http.delete(`/collegeCourses/${data.id}/${data.version}`)
}
// 课程转移
export function courseManagementSetCourseShift(data) {
  return http.put(`/collegeCourses/courseShift`, { data })
}
// 更改学习人群(只有住房宝数据有此操作)
export function courseManagementSetZFB(data) {
  return http.put(`/collegeCourses/editCrowd`, { data })
}
// // 获取讲师信息
// export function courseManagementGetLecturer(): Promise<any> {
//   return http.get(`/courseManagement/getLecturer`)
// }

// ====================================================
// // 章节选课列表
// // 章节课程
// export function courseManagementGetVideo() {
//   return http.get(`/courseManagement/getVideo`)
// }
// 课程详情
export function classDetails(params) {
  return http.get(`/courseManagement/getCourseDetail`, { params })
}

// =================================================
// 任务管理
// 分页查询
export function collegeTaskList(data): Promise<any> {
  return http.post(`/collegeTasks/page`, { data })
}
// 课程标题下拉列表
export function collegeTaskGetAddList(data) {
  return http.post(`/collegeTasks/getAddList`, { data })
}

// // 获取人员列表
// export function collegeTaskgetDeptList(params) {
//   return http.get(`/collegeTasks/getTree/${params.courseId}`)
// }

// // 获取人员列表
// export function collegeTaskgetUserList(params) {
//   return http.get(`/collegeTasks/getRoles/${params.courseId}`)
// }

// 立即发布 初始化任务学习记录
export function collegeModulePublish(data) {
  return http.put(`/collegeTasks/publish/${data.id}/${data.version}`)
}

// 新增
export function collegeTaskSave(data) {
  return http.post(`/collegeTasks`, {
    data,
    timeout: 1000 * 60 * 60 * 2,
  })
}
// 删除
export function collegeTaskDelete(data): Promise<Res> {
  return http.delete(`/collegeTasks/${data.id}/${data.version}`)
}
// 任务管理修改反显
export function collegeTaskGetEditEcho(data) {
  return http.get(`/collegeTasks/getDetail/${data.id}`)
}
// 任务管理修改
export function collegeTaskEdit(id, version, data) {
  return http.put(`/collegeTasks/${id}/${version}`, { data })
}
// 部门
export function schoolDeptList(data) {
  return http.get(`/collegeTasks/getTree/${data.courseId}`)
}
// 角色
export function schoolRoleList(data) {
  return http.get(`/collegeTasks/getRoles/${data.courseId}`, {
    data,
  })
}
// ====================================================
// 任务统计
// 分页查询
export function taskStatisticsList(data) {
  return http.post(`/taskStatistics/page`, {
    data,
  })
}
// ================================================================
// 课程统计
// 分页查询
export function courseStatisticsList(data) {
  return http.post(`/courseStatistics/page`, {
    data,
  })
}
// 课程统计详情
export function courseStatisticsDetails(params) {
  return http.get(`/courseStatistics/detail/${params.courseId}`)
}

/**
 * 商学院-经纪人端首页
 */
// 列表
export function homePageList(data) {
  return http.post(`/homePage/list`, {
    data,
  })
}

/**
 * 商学院-经纪人端首页-上新课程
 */
// 列表
export function listNewCourse() {
  return http.get(`/homePage/listNewCourse`)
}

/**
 * 商学院-经纪人端首页-热门课程
 */
// 列表
export function listHotCourse() {
  return http.get(`/homePage/listHotCourse`)
}
// 商学院-经纪人端全部和5个学堂列表
export function homePageCourseList(data) {
  return http.post(`/homePage/pageByModule`, {
    data,
  })
}
// 商学院-轮播图列表
export function collegeBannerHomeList() {
  return http.get(`/collegeBanners/list`)
}

/**
 * 学习记录
 */
// 商学院-经纪人端相关课程列表（后台写死20条每页）
export function collegeLearningRecordGetMyCourses(courseId) {
  return http.get(`/college/learn/correlation/${courseId}`)
}
// 商学院-经纪人端课程学习详情页
export function collegeLearningRecordGetCourseByCourseId(courseId) {
  return http.get(`/college/learn/detail/${courseId}`)
}
// 商学院-经纪人端课程学习课节信息局部刷新
export function collegeLearningRecordGetCourseByLessonsId(params) {
  return http.get(`/collegeLearningRecord/getCourseByLessonsId`, {
    params,
  })
}

// 商学院-经纪人端 60s发送一次
export function collegeLearningRecordContinuousPlay(params) {
  return http.get(`/collegeLearningRecord/continuousPlay`, {
    params,
  })
}

// 商学院-经纪人端 快进、快退，调整进度不记录时长(redis)
export function collegeLearningRecordAlterSpeed(params) {
  return http.get(`/collegeLearningRecord/alterSpeed`, {
    params,
  })
}
// 商学院-经纪人端首次播放时调用
export function collegeLearningRecordFirstPlay(params) {
  return http.get(`/collegeLearningRecord/firstPlay`, {
    params,
  })
}
// 商学院-经纪人端暂停、播放完毕、退出本次学习，记录学习进度及时长(存redis及数据表，异步处理)
export function collegeLearningRecordSuspendPlay(params) {
  return http.get(`/collegeLearningRecord/suspendPlay`, {
    params,
  })
}
// 商学院-经纪人端 点赞
export function collegeMyCourseSetPraise(courseId, version) {
  return http.put(`/collegeMyCourse/praise/${courseId}/${version}`)
}

// 商学院-经纪人端 我的课程 任务列表
export function collegeMyCourseTaskList(flagFinish) {
  return http.get(`/collegeMyCourse/myTask/${flagFinish}`,)
}

// 商学院-经纪人端 我的课程 
export function collegeMyCourseList(type) {
  return http.get(`/collegeMyCourse/myCourse/${type}`)
}

// 首页 个人业绩、公司排名、战区排名、行政区排名
export function statisticsBrokerBase() {
  return http.post(`/statistics/broker/base`)
}
// 首页 查询我的任务未完成数量
export function collegeMyCourseGetNoCompleteCount() {
  return http.get(`/collegeMyCourse/getNoCompleteCount`, {})
}
