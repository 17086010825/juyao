/*
 * @Description: 淘宝池分配 dialog-hook
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-12-23 15:56:02
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2022-12-23 16:08:51
 */
import type * as CustomerType from '@/views/customer/source/management/types'
import { ElMessage } from 'element-plus'
import * as api from '@/api/customer'

const useAllocationTaoBaoDialog = () => {
  function closeAllocationTaoBaoDialog(emits) {
    emits('close')
  }

  /**
   * 单个分配REQ
   * @param {CustomerType.AllocationDialogForm} form
   */
  const requestSubmitAllocation = async (form: CustomerType.AllocationDialogForm, emits) => {
    await api.customerAllocationFromTaoBao(form)
    ElMessage.success('操作成功!')
    emits('submit')
  }

  /**
   * 批量分配REQ
   * @param {CustomerType.AllocationDialogForm} form
   */
  const requestSubmitBatchAllocation = async (form: CustomerType.AllocationDialogForm, emits) => {
    await api.customerBatchAllocationFromTaoBao(form)
    ElMessage.success('操作成功!')
    emits('submit')
  }

  return {
    closeAllocationTaoBaoDialog,
    requestSubmitAllocation,
    requestSubmitBatchAllocation,
  }
}

export default useAllocationTaoBaoDialog
