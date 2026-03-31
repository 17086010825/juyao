/*
 * @Description: 转入装修 dialog-store
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-23 09:30:44
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2022-11-23 09:55:00
 */
import * as api from '@/api/customer'
import { ElMessage } from 'element-plus'
import type * as CustomerType from '@/views/customer/source/management/types'

const useTransferFitmentDialog = () => {
  /**
   *关闭弹窗
   * @param {*} emits
   */
  function closeTransferFitmentDialog(emits) {
    emits('close')
  }

  /**
   * 转入装修REQ
   * @param {CustomerType.TransferFitmentDialogForm} form
   * @param {*} emits
   */
  const requestSaveTransferFitment = async (form: CustomerType.TransferFitmentDialogForm, emits) => {
    await api.saveTransferFitment(form.guestId, form.receiverId)
    ElMessage.success('操作成功!')
    emits('submit')
  }

  return {
    requestSaveTransferFitment,
    closeTransferFitmentDialog,
  }
}

export default useTransferFitmentDialog
