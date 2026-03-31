/*
 * @Description: 罚款记录-批量交款
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-04-03 11:11:34
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-12 21:26:34
 */
import type { Ref } from 'vue'
import type { FormInstance } from 'element-plus'
import type * as PenaltyType from '@/views/personnel/penalty/penaltyHistory/types'
import { ElMessage, ElMessageBox } from 'element-plus'
import * as api from '@/api/personnel'
import useBank from '@/hook/useBank'

const { bankCardInfo, getBankCardInfo } = useBank()
const usePenaltyPaymentDialog = (props, formState) => {
  /**
   * 关闭 弹窗
   * @param {*} emits
   */
  function closePenaltyPaymentDialog(emits) {
    emits('close')
  }

  /**
   * 删除操作
   * @param {*} index
   */
  const handleRemove = (index, formState) => {
    formState.list.splice(index, 1)
  }

  /**
   * 批量交款
   * @param {(FormInstance | undefined)} formEl
   * @param {*} emits
   */
  const submitForm = async (formEl: FormInstance | undefined, emits) => {
    if (!formEl) return
    await formEl.validate(async (valid) => {
      if (valid) {
        console.log('params:', formState)
        await api.batchPenaltyPayment(formState)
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
    formState.list = props.checkedList.map((v) => ({
      id: v.id,
      userName: v.userName,
      deptName: v.deptName,
      idCard: v.idCard,
      fineItemName: v.fineItemName,
      fineSum: v.fineSum,
      // 收款银行
      paymentBankId: null,
      // 收款银行名称
      paymentBankName: null,
      // 流水号
      paymentNumber: null,
      // 备注
      paymentRemark: null,
      version: v.version,
    }))
  }

  return {
    init,
    bankCardInfo,
    submitForm,
    handleRemove,
    closePenaltyPaymentDialog,
  }
}

export default usePenaltyPaymentDialog
