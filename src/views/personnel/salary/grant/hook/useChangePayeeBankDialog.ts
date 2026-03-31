/*
 * @Description: 变更付款银行
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-04-10 20:42:16
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-18 21:45:32
 */
import { ElMessage } from 'element-plus'
import type { FormInstance } from 'element-plus'
import * as api from '@/api/salary'
import type * as GrantType from '@/views/personnel/salary/grant/types'
import useEnum from '@/hook/useEnum'

const { initBankEnum, enumMap } = useEnum()
const useChangePayeeBankDialog = (props, formState) => {
  // 初始化下拉配置项
  async function initEnums() {
    await initBankEnum()
  }

  /**
   * 关闭弹窗
   * @param {*} emits
   */
  function closeChangePayeeBankDialog(emits) {
    emits('close')
  }

  /**
   * 变更付款银行
   * @param {(FormInstance | undefined)} formEl
   * @param {*} emits
   */
  const submitForm = async (formEl: FormInstance | undefined, emits) => {
    if (!formEl) return
    await formEl.validate(async (valid) => {
      if (valid) {
        console.log('params::::', formState)
        await api.changePayeeBank(formState)
        ElMessage.success(`操作成功!`)
        emits('submit')
      }
    })
  }

  /**
   * 初始化
   */
  const init = () => {
    initEnums()
  }

  return {
    init,
    enumMap,
    submitForm,
    closeChangePayeeBankDialog,
  }
}

export default useChangePayeeBankDialog
