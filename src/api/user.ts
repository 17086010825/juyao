import { http } from '@/utils/http'

// export type UserResult = {
//   success: boolean;
//   data: {
//     /** 用户名 */
//     username: string;
//     /** 当前登陆用户的角色 */
//     roles: Array<string>;
//     /** `token` */
//     accessToken: string;
//     /** 用于调用刷新`accessToken`的接口时所需的`token` */
//     refreshToken: string;
//     /** `accessToken`的过期时间（格式'xxxx/xx/xx xx:xx:xx'） */
//     expires: Date;
//   };
// };

export type UserResult = {
  code: number
  message: string
  data: {
    /** 接口地址 */
    accessAddress: string
    /** 令牌 */
    token: string
    /** ??? */
    type: number
    /** 用户名 */
    userNick: string
  }
}

export type RefreshTokenResult = {
  success: boolean
  data: {
    /** `token` */
    accessToken: string
    /** 用于调用刷新`accessToken`的接口时所需的`token` */
    refreshToken: string
    /** `accessToken`的过期时间（格式'xxxx/xx/xx xx:xx:xx'） */
    expires: Date
  }
}

/** 刷新token */
export const refreshTokenApi = () => {
  // return http.request<RefreshTokenResult>("post", "/refreshToken", { data });
  return http.get(`/estateAuth/refreshToken`)
}

// 登录
export const getLogin = (data: object) => {
  return http.post(`/estateAuth/login`, { data })
}

// 刷新token
export const refreshToken = () => {
  return http.get(`/estateAuth/refreshToken`)
}

// 退出登录
export const logOff = () => {
  return http.get(`/estateAuth/logout`)
}

// TODO: 该接口还没有对接 修改密码
export const updatePassword = (authUserId: string, data: object) => {
  return http.put(`/estateAuth/${authUserId}`, { data })
}

// 用户列表
export const userList = (data: object) => {
  return http.post(`/api/admin/outer/sys/users/page`, { data })
}

// 新增用户
export const addUser = (data: object) => {
  return http.post(`/api/admin/outer/sys/users/`, { data })
}

// 更新用户
export const updateUser = (id: number, data: object) => {
  return http.put(`/api/admin/outer/sys/users/${id}`, { data })
}

// 删除用户
export const deleteUser = (id: number) => {
  return http.delete(`/api/admin/outer/sys/users/${id}`)
}

// 重置密码
export const resetPassword = (id: number) => {
  return http.request('put', `/api/admin/outer/sys/users/resetPassword/${id}`)
}

// 用户信息
export const userInfoById = (id: number) => {
  return http.get(`/api/admin/outer/sys/users/${id}`)
}
// 用户模糊搜索(提升检索速度)
export const userLikeV2 = (name, params) => {
  return http.get(`/user/likeLucene/${name}`, { params })
}

/**
 * 用户模糊查询
 * @param {*} userNick
 * @param {*} status
 * @return {*}
 */
export const userLike = (userNick, status) => {
  return http.get(`/commons/users/${userNick}/${status}`)
}

// 查询某一部门下所有用户
export const userGetDeptId = (deptId) => {
  return http.get(`/commons/users/${deptId}`)
}
// 登录人信息
export const loginUserInfo = () => {
  return http.get(`/adminUsers/loginInfo`)
}
