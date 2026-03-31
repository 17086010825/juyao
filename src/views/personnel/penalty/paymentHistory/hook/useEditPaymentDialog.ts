/*
 * @Description: 修改交款记录
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-04-04 10:19:02
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-13 14:28:17
 */
import type { Ref } from 'vue'
import type { FormInstance } from 'element-plus'
import { ElMessage } from 'element-plus'
import * as api from '@/api/personnel'
import useBank from '@/hook/useBank'

const { bankCardInfo, getBankCardInfo } = useBank()
const useEditPaymentDialog = (props, formState) => {
  /**
   * 关闭 弹窗
   * @param {*} emits
   */
  function closeEditPaymentDialog(emits) {
    emits('close')
  }

  const submitForm = async (formEl: FormInstance | undefined, emits) => {
    if (!formEl) return
    await formEl.validate(async (valid) => {
      if (valid) {
        await api.updatePayment(formState.id, formState)
        ElMessage.success('操作成功!')
        emits('submit')
      }
    })
  }

  /**
   * 初始化
   */
  const init = async () => {
    getBankCardInfo()
    const res: any = await api.getPaymentDetail(props.listId)
    const data = res.data || {}
    Object.assign(formState, data)
  }

  return {
    init,
    bankCardInfo,
    submitForm,
    closeEditPaymentDialog,
  }
}

export default useEditPaymentDialog
