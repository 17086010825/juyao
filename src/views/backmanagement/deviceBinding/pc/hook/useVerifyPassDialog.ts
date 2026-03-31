/*
 * @Description: PC设备审核通过
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-04-13 21:51:59
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-14 14:01:10
 */
import type { Ref } from 'vue'
import type { FormInstance } from 'element-plus'
import { ElMessage, ElMessageBox } from 'element-plus'
import * as api from '@/api/backmanagement'

const useVerifyPassDialog = (formState) => {
  /**
   * 关闭 弹窗
   * @param {*} emits
   */
  function closeDialog(emits) {
    emits('close')
  }

  /**
   * 审核通过
   * @param {(FormInstance | undefined)} formEl
   * @param {*} emits
   */
  const submitForm = async (formEl: FormInstance | undefined, emits) => {
    if (!formEl) return
    await formEl.validate(async (valid) => {
      if (valid) {
        await api.verifyBindingPass(formState)
        ElMessage.success('操作成功!')
        emits('submit')
      }
    })
  }

  return {
    submitForm,
    closeDialog,
  }
}

export default useVerifyPassDialog
