/*
 * @Description: 修改密码
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-04-20 15:59:34
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-20 16:14:16
 */
export interface UpdatePasswordForm {
  /** 旧密码 */
  oldPassword: string
  /** 新密码 */
  newPassword: string
  /** 确认密码 */
  confirmPassword: string
}
