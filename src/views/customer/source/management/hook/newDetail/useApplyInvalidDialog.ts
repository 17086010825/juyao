/*
 * @Description: 申请无效
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-23 19:46:41
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2022-12-19 14:16:17
 */
import * as api from '@/api/customer'
import { ElMessage, ElMessageBox } from 'element-plus'
import type * as CustomerType from '@/views/customer/source/management/types'
import useEnum from '@/hook/useEnum'

const { initEnum, enumMap } = useEnum()
const useApplyInvalid = () => {
  // 初始化下拉配置项
  async function initEnums() {
    await initEnum()
  }

  /**
   *关闭弹窗
   * @param {*} emits
   */
  function closeApplyInvalidDialog(emits) {
    emits('close')
  }

  /**
   * 申请无效REQ
   * @param {CustomerType.ApplyInvalidDialogForm} form
   * @param {*} emits
   */
  const requestSaveApplyInvalid = async (form: CustomerType.ApplyInvalidDialogForm, emits) => {
    await api.saveApplyInvalid(form.guestId, form.version, form)
    ElMessage.success('操作成功!')
    emits('submit')
  }

  return {
    enumMap,
    initEnums,
    closeApplyInvalidDialog,
    requestSaveApplyInvalid,
  }
}

export default useApplyInvalid
