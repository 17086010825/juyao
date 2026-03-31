/*
 * @Description: 写跟进 dialog-hook
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-27 10:10:48
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2022-11-27 10:15:32
 */
import type { Ref } from 'vue'
import type * as CustomerType from '@/views/customer/source/management/types'
import { ElMessage, ElMessageBox } from 'element-plus'
import * as api from '@/api/customer'
import useEnum from '@/hook/useEnum'

const { initEnum, enumMap } = useEnum()

const useWriteFollowDialog = () => {
  // 初始化下拉配置项
  async function initEnums() {
    await initEnum()
  }

  /**
   * 关闭 写跟进弹窗
   */
  function closeWriteFollowDialog(emits) {
    emits('close')
  }

  /**
   * 写跟进
   * @param {CustomerType.WriteFollowForm} form
   * @param {*} emits
   */
  const requestSaveWriteFollow = async (form: CustomerType.WriteFollowForm, emits) => {
    console.log('params:::', form)
    await api.saveCustomerWriteFollow(form)
    ElMessage.success('操作成功!')
    emits('submit')
  }

  return {
    enumMap,
    initEnums,
    closeWriteFollowDialog,
    requestSaveWriteFollow,
  }
}

export default useWriteFollowDialog
