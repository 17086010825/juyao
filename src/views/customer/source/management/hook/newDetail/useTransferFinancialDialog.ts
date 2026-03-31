/*
 * @Description: 转入金融-dialog-hook
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-23 08:15:26
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2022-11-23 08:31:00
 */
import * as api from '@/api/customer'
import { ElMessage, ElMessageBox } from 'element-plus'
import type * as CustomerType from '@/views/customer/source/management/types'

const useTransferFinancialDialog = () => {
  const transferFinancialDialog = reactive({})

  /**
   *关闭弹窗
   * @param {*} emits
   */
  function closeTransferFinancialDialog(emits) {
    emits('close')
  }

  /**
   * 转入金融REQ
   * @param {CustomerType.TransferFinancialDialogForm} form
   * @param {*} emits
   */
  const requestSaveTransferFinancial = async (form: CustomerType.TransferFinancialDialogForm, emits) => {
    await api.saveTransferFinancial(form.guestId, form.receiverId)
    ElMessage.success('操作成功!')
    emits('submit')
  }

  return {
    transferFinancialDialog,
    requestSaveTransferFinancial,
    closeTransferFinancialDialog,
  }
}

export default useTransferFinancialDialog
