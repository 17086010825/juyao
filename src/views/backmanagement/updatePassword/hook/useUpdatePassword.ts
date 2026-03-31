/*
 * @Description:修改密码
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-04-20 16:01:01
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-20 19:03:29
 */
import type { Ref } from 'vue'
import type { FormInstance } from 'element-plus'
import type * as UpdatePasswordType from '@/views/backmanagement/updatePassword/types'
import { ElMessage, ElMessageBox } from 'element-plus'
import * as api from '@/api/backmanagement'
import useJump from '@/hook/useJump'

const { closeTag } = useJump()
const useUpdatePassword = (
  formState: UpdatePasswordType.UpdatePasswordForm,
) => {
  /**
   * 取消设置
   */
  const handleCancel = () => {
    formState.confirmPassword = null
    formState.newPassword = null
    formState.confirmPassword = null
  }

  /**
   * 设置周期规则
   * @param {(FormInstance | undefined)} formEl
   */
  const submitForm = async (formEl: FormInstance | undefined, emits) => {
    if (!formEl) return
    await formEl.validate(async (valid) => {
      if (valid) {
        console.log('params::::', formState)
        await api.updatePassword(formState)
        ElMessage.success('操作成功!')
        closeTag('/static/updatePassword')
      }
    })
  }

  return {
    handleCancel,
    submitForm,
  }
}

export default useUpdatePassword
