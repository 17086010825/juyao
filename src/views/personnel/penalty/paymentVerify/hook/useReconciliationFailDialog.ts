/*
 * @Description:交款审核-对账失败
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-04-04 14:06:20
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-13 16:07:00
 */
import type { Ref } from 'vue'
import type { FormInstance } from 'element-plus'
import type * as VerifyType from '@/views/personnel/penalty/paymentVerify/types'
import { ElMessage, ElMessageBox } from 'element-plus'
import * as api from '@/api/personnel'

const useReconciliationFailDialog = (props, formState) => {
  /**
   * 关闭 弹窗
   * @param {*} emits
   */
  function closeReconciliationFailDialog(emits) {
    emits('close')
  }

  /**
   * 交款审核-对账失败
   * @param {(FormInstance | undefined)} formEl
   * @param {*} emits
   */
  const submitForm = async (formEl: FormInstance | undefined, emits) => {
    if (!formEl) return
    await formEl.validate(async (valid) => {
      if (valid) {
        console.log('params::::', formState)
        await api.verifyReconciliationReject(formState)
        ElMessage.success('操作成功!')
        emits('submit')
      }
    })
  }

  return {
    submitForm,
    closeReconciliationFailDialog,
  }
}

export default useReconciliationFailDialog
