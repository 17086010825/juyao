/*
 * @Description:确认到访 dialog-hook
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-12-22 16:10:28
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2023-01-04 11:42:32
 */
import type * as CustomerType from '@/views/customer/source/newHouse/types'
import { ElMessage, ElMessageBox } from 'element-plus'
import * as api from '@/api/customer'

const useConfirmVisitDialog = () => {
  const confirmVisitState = reactive({
    visitData: {} as any,
  })

  const closeConfirmVisitDialog = (emits) => {
    emits('close')
  }

  /**
   * 确认到访REQ
   * @param {CustomerType.ConfirmVisitForm} form
   * @param {*} emits
   */
  const requestSaveConfirmVisit = async (form: CustomerType.ConfirmVisitForm, emits) => {
    console.log('params:', form)
    await api.saveConfirmVisit(form)
    ElMessage.success('操作成功!')
    emits('submit')
  }

  /**
   * 获取到访信息
   * @param {string} taskId
   */
  const requestVisitInfo = async (taskId: string) => {
    const res: any = await api.getVisitInfo(taskId)
    confirmVisitState.visitData = res.data || {}
  }

  /**
   * 更新到访信息
   * @param {string} taskId
   * @param {object} data
   */
  const requestUpdateVisit = async (taskId: string, form: CustomerType.ConfirmVisitForm, emits) => {
    await api.updateVisitInfo(taskId, form)
    ElMessage.success('操作成功!')
    emits('submit')
  }

  return {
    confirmVisitState,
    requestVisitInfo,
    requestUpdateVisit,
    requestSaveConfirmVisit,
    closeConfirmVisitDialog,
  }
}

export default useConfirmVisitDialog
