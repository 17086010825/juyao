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
  version: number,
  state: string
}
export interface UserJobs {
  id: string
  jobName: string
  jobType: number
}