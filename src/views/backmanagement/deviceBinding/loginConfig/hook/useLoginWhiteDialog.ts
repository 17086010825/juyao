/*
 * @Description: 登录配置-新增登录白名单
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-04-16 11:16:14
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-16 13:18:31
 */
import type { Ref } from 'vue'
import type { FormInstance } from 'element-plus'
import type * as ConfigType from '@/views/backmanagement/deviceBinding/loginConfig/types'
import { ElMessage, ElMessageBox } from 'element-plus'
import * as api from '@/api/backmanagement'

const useLoginWhiteDialog = (formState) => {
  /**
   * 关闭 弹窗
   * @param {*} emits
   */
  function closeDialog(emits) {
    emits('close')
  }

  /**
   * 新增罚款
   * @param {(FormInstance | undefined)} formEl
   * @param {*} emits
   */
  const submitForm = async (formEl: FormInstance | undefined, emits) => {
    if (!formEl) return
    await formEl.validate(async (valid) => {
      if (valid) {
        console.log('params::::', formState)
        await api.saveLoginWhite(formState)
        ElMessage.success('操作成功!')
        emits('submit')
      }
    })
  }

  /**
   * 初始化
   */
  const init = async () => {}

  return {
    init,
    submitForm,
    closeDialog,
  }
}

export default useLoginWhiteDialog
