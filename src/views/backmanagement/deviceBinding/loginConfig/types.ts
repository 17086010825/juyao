export interface TableRow {
  id: string
  flagRestrict: number
  flagAppRestrict: number
  version: number
}

export interface ListSearch {
  current: number
  size: number
  // 账号名称
  userName: string
  // 所属部门
  deptId: string
  deptIdList: string[]
  // PC登录限制
  flagRestrict: number
  // App登录限制
  flagAppRestrict: number
}

export interface LoginWhiteForm {
  // 用户id
  userId: string
  userIdList: string[]
  flagRestrict: number
  flagAppRestrict: number
}
