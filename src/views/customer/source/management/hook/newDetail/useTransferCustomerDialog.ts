/*
 * @Description: 转移客源（单个、批量）
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-23 09:44:34
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2022-12-11 10:39:58
 */
import * as api from '@/api/customer'
import { ElMessage } from 'element-plus'
import type * as CustomerType from '@/views/customer/source/management/types'

interface SingleTransferForm {
  guestId: string
  receiverId: string
}

interface BatchTransferForm {
  guestIdList: string[]
  receiverId: string
}

const useTransferCustomerDialog = () => {
  /**
   *关闭弹窗
   * @param {*} emits
   */
  function closeTransferCustomerDialog(emits) {
    emits('close')
  }

  /**
   *  客源单个转移
   * @param {SingleTransferForm} form
   */
  const requestSaveSingleTransfer = async (form: SingleTransferForm, emits) => {
    console.log('🚀 ~ file: useTransferCustomerDialog.ts ~ line 37 ~ form', form)
    await api.saveSingleTransferCustomer(form)
    ElMessage.success('操作成功!')
    emits('submit')
  }

  /**
   * 客源批量转移
   * @param {BatchTransferForm} form
   * @param {*} emits
   */
  const requestSaveBatchTransfer = async (form: BatchTransferForm, emits) => {
    console.log('🚀 ~ file: useTransferCustomerDialog.ts ~ line 49 ~ form', form)
    await api.saveBatchTransferCustomer(form)
    ElMessage.success('操作成功!')
    emits('submit')
  }

  return {
    requestSaveSingleTransfer,
    requestSaveBatchTransfer,
    closeTransferCustomerDialog,
  }
}

export default useTransferCustomerDialog
