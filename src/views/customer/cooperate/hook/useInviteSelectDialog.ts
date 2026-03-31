/*
 * @Description: 合作客-继续邀请-选择指定人或指定门店 dialog-hook
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-12-05 08:05:06
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-01-14 14:09:19
 */
import type { Ref } from 'vue'
import { ElMessage, ElMessageBox } from 'element-plus'
import type * as CustomerType from '@/views/customer/cooperate/types'
import useEnum from '@/hook/useEnum'
import * as api from '@/api/customer'

const useInviteSelectDialog = () => {
  function closeInviteSelectDialog(emits) {
    emits('close')
  }

  /**
   * 继续邀请
   * @param {object} data
   * @param {*} emits
   */
  const requestGoOnInvite = async (form: CustomerType.GoOnInviteForm, emits) => {
    console.log('params:', form)
    await api.goOnInvite(form.id, form.version, form)
    ElMessage.success('操作成功!')
    emits('submit')
  }

  return {
    requestGoOnInvite,
    closeInviteSelectDialog,
  }
}

export default useInviteSelectDialog
