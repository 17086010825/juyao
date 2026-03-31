/*
 * @Description: 新房业务记录 dialog-store
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-21 15:30:14
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2022-11-21 15:32:20
 */
import type { Ref } from 'vue'
import type * as CustomerType from '@/views/customer/source/follow/types'
import { defineStore } from 'pinia'
import { ElMessage, ElMessageBox } from 'element-plus'
import useEnum from '@/hook/useEnum'
import * as api from '@/api/customer'

export const useNewHouseRecordDialogStore = defineStore('customerNewHouseRecordDialogStore', () => {
  const newHouseRecordDialog = reactive({
    id: null,
    visible: false,
  })

  /**
   * 打开 跟进记录弹窗
   * @param {string} id
   */
  function openNewHouseRecordDialog() {
    // newHouseRecordDialog.id = id
    newHouseRecordDialog.visible = true
  }

  /**
   * 关闭 跟进记录弹窗
   */
  function closeNewHouseRecordDialog() {
    // newHouseRecordDialog.id = null
    newHouseRecordDialog.visible = false
  }

  return {
    newHouseRecordDialog,
    openNewHouseRecordDialog,
    closeNewHouseRecordDialog,
  }
})
