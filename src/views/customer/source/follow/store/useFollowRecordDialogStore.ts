/*
 * @Description:查看跟进记录 dialog-store TODO:delete
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-21 14:55:49
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2022-11-27 13:56:05
 */
import type { Ref } from 'vue'
import type * as CustomerType from '@/views/customer/source/follow/types'
import { defineStore } from 'pinia'
import { ElMessage, ElMessageBox } from 'element-plus'
import useEnum from '@/hook/useEnum'
import * as api from '@/api/customer'

export const useFollowRecordDialogStore = defineStore('customerFollowRecordDialogStore', () => {
  const followRecordDialog = reactive({
    id: null,
    visible: false,
  })

  /**
   * 打开 跟进记录弹窗
   * @param {string} id
   */
  function openFollowRecordDialog() {
    // followRecordDialog.id = id
    followRecordDialog.visible = true
  }

  /**
   * 关闭 跟进记录弹窗
   */
  function closeFollowRecordDialog() {
    // followRecordDialog.id = null
    followRecordDialog.visible = false
  }

  return {
    followRecordDialog,
    openFollowRecordDialog,
    closeFollowRecordDialog,
  }
})
