/*
 * @Description: 人事档案
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-09-26 09:10:39
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-13 09:48:31
 */

import { string } from 'vue-types'

export type ArchivesDialogType = 'add' | 'edit'

export interface ListSearch {
  current: number
  size: number
  searchType: string
  searchTypeValue: string
  userName: string
  staffName: string
  userCode: string
  userPhone: string
  deptName: string
  deptIds: string[]
  deptId: string
  userTenureStatus: number
  changeType: number
  recruitType: number
  jobId: number
  userStatus: number
  dateType: string
  startDate: string
  endDate: string
  entryDateStart: string
  entryDateEnd: string
  leaveDateStart: string
  leaveDateEnd: string
  staffBirthdayStart: string
  staffBirthdayEnd: string
  idCard: string
}

export interface TableRow {
  id: string
  version: number
}

export interface UserJobs {
  id: string
  jobName: string
  jobType: number
}

export interface ArchivesDialogForm {
  userName: string
  userNick: string
  userSex: number
  idCard: string
  userPhone: string
  userEmail: string
  deptIds: string[]
  deptId: string
  recruitType: number
  introducerUserIds: string[]
  introducerUserId: string
  introducerUserName: string
  userStatus: number
  entryDate: string
  basicSalary: string
  needType: string[]
  userJobs: UserJobs[]
  userRoleIds: string[]
  dataPermIds: string[]
  version: number
}

export interface UserInfoForm {
  userId: string
  userNick: string
  userEmail?: string
  createByName?: string
  flagBlack?: number
  lastLoginTime?: string
  createTime?: string
  mac?: string
  userStatusName?: string
  version: number
}

export interface PersonalForm {
  userId: string
  userNick: string
  userSex: number
  staffCardName: string
  staffBirthday: string
  idCard: string
  userPhone: string
  staffCardAddress: string
  staffRegisterType: number
  staffNative: string
  staffCurrentAddress: string
  staffBloodType: number
  staffMaritalStatus: number
  staffPoliticalOutlook: number
  education: number
  staffNation: number
  nailCode: string
  weChatCode: string
  remarks: string
  avatar: string
  imgList: string[]
  version: number
  staffId?: string
}

export interface JobInfoForm {
  isAdmin: boolean
  // 招聘渠道、介绍人是否可编辑
  isEditChannel: boolean
  userId: string
  staffId: string
  userCode: string
  userTenureStatusName: string
  deptName: string
  jobNames: UserJobs[]
  roleNames: string
  basicSalary: string
  recruitType: number
  // 介绍人
  introducerUserIds: string[]
  introducerUserId: string
  introducerUserName?: string
  firstEntryDate: string
  entryDate: string
  probationType: number
  becameDate: string
  userType: number
  // 直属主管
  leaderUserIds: string[]
  leaderUserId: string
  leaderUserName: string
  userAge: number
  userPoints: number
}

export interface FileType {
  name: string
  url: string
}

export interface ContractForm {
  id: string
  contractCompanyName: string
  contractType: number
  contractStartDate: string
  contractEndDate: string
  contractLimit: string
  contractStatus: number
  contractNum: number
  contractFile: FileType[]
}

export interface SocialForm {
  providentFundNo: string
  providentFundStatus: number
  insuranceSocialNo: string
  insuranceSocialStatus: number
  insuranceStatus: number
}

export interface ExperienceForm {
  workStartDate: string
  workCompanyName: string
  workEndDate: string
  workNote: string
  workWitnessName: string
  workWitnessTel: string
  workAge: string
  workJobNote: string
  workLeavingNote: string
}

export interface Prove {
  id: string
  evidenceType: number
  evidenceTypeName: string
  evidenceFilePath: string
}

export interface ProveForm {
  id: string
  imgList: []
  proves: Prove[]
}

export interface UploadProveDialogForm {
  // 材料id
  proveId: string
  evidenceType: number
  evidenceTitle: string
  evidenceFilePath: string
  imgList: string[]
  version: number
}

export interface BankCardForm {
  id: string
  bankId: string
  bankBranchId: string
  bankNo: string
  bankPayeeName: string
}

export interface EmergencyForm {
  // 用户id
  userId: string
  // 人事唯一id
  staffId: string
  callUserName: string
  callUserTel: string
  callUserType: number
  version: number
}

export interface FamilyForm {
  // 系统用户id
  userId: string
  // 人事档案唯一id
  staffId: string
  familyUserName: string
  familyUserTel: string
  familyUserType: number
  version: number
}

export interface AuthorizationForm {
  needTypes: number[]
  version: number
}

export interface ChangeForm {
  id?: string
  userId: string
  userTenureStatus: number
  userName?: string
  changeType?: number
  recruitType?: number
  introducerIds: string[]
  introducerId?: string
  introducerDeptId?: number
  changeReason?: string
  userJobs?: UserJobs[]
  userRoleIds?: []
  dataPermIds?: []
  deptAllName?: string
  changeFront?: string
  // 变动部门
  changeAfters: string[]
  changeAfter?: string
  userCode?: string
  userNick?: string
  deptName?: string
}
