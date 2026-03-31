/*
 * @Description:确认到访
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-17 17:38:49
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2022-11-17 18:54:39
 */
import { defineStore } from 'pinia'
import { ElMessage, ElMessageBox } from 'element-plus'
import type * as CustomerType from '@/views/customer/source/newHouse/types'
import * as api from '@/api/customer'

interface OpenDialog {
  id: string
}

export const useConfirmVisitDialogStore = defineStore('customerConfirmVisitDialogStore', () => {
  const confirmVisitDialog = reactive({
    id: null,
    visible: false,
  })

  /**
   * 打开 确认到访弹窗
   * @param {OpenDialog} dialog
   */
  function openConfirmVisitDialog(dialog: OpenDialog) {
    confirmVisitDialog.id = dialog.id
    confirmVisitDialog.visible = true
  }

  /**
   * 关闭 确认到访弹窗
   */
  function closeConfirmVisitDialog() {
    confirmVisitDialog.id = null
    confirmVisitDialog.visible = false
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
    closeConfirmVisitDialog()
    emits('close')
  }

  return {
    confirmVisitDialog,
    openConfirmVisitDialog,
    closeConfirmVisitDialog,
    requestSaveConfirmVisit,
  }
})
