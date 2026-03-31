/*
 * @Description: 无效池分配dialog-hook
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-12-23 16:11:54
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2022-12-23 16:18:46
 */
import type * as CustomerType from '@/views/customer/source/management/types'
import { ElMessage } from 'element-plus'
import * as api from '@/api/customer'

const useAllocationInvalidDialog = () => {
  function closeAllocationInvalidDialog(emits) {
    emits('close')
  }

  /**
   * 分配REQ
   * @param {CustomerType.AllocationDialogForm} form
   */
  const requestSubmitAllocation = async (form: CustomerType.AllocationDialogForm, emits) => {
    await api.customerAllocationFromInvalid(form)
    ElMessage.success('操作成功!')
    emits('submit')
  }

  /**
   * 批量分配REQ
   * @param {CustomerType.AllocationDialogForm} form
   */
  const requestSubmitBatchAllocation = async (form: CustomerType.AllocationDialogForm, emits) => {
    console.log('=>>>>>>>>>>>>>', form)
    await api.customerBatchAllocationFromInvalid(form)
    ElMessage.success('操作成功!')
    emits('submit')
  }

  return {
    closeAllocationInvalidDialog,
    requestSubmitAllocation,
    requestSubmitBatchAllocation,
  }
}

export default useAllocationInvalidDialog
