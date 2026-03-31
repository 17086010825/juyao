/*
 * @Description: 工资收回-新增Dialog hook
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-04-11 16:41:15
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-19 14:44:43
 */
import { ElMessage } from 'element-plus'
import * as api from '@/api/salary'
import useEnum from '@/hook/useEnum'
import type { FormInstance } from 'element-plus'
import type * as RetrieveType from '@/views/personnel/salary/retrieve/types'

const { initEnum, initBankEnum, enumMap } = useEnum()
const useAddRetrieveDialog = (
  formState: RetrieveType.AddRetrieveForm,
  emits,
) => {
  // 初始化下拉配置项
  async function initEnums() {
    await initEnum()
  }
  /**
   * 关闭弹窗
   * @param {*} emits
   */
  function closeDialog(emits) {
    emits('close')
  }

  /**
   * 格式化银行信息到服务端
   * @param {*} val
   */
  function handleFormatBankInfo(val) {
    const checkedObj = enumMap.value.BankEnum.find((v) => v.code === val)
    formState.bankMsg = checkedObj.label
    formState.bankCard = checkedObj.cardNum
  }

  /**
   * 新增工资收回
   * @param {(FormInstance | undefined)} formEl
   */
  const submitForm = async (formEl: FormInstance | undefined) => {
    if (!formEl) return
    await formEl.validate(async (valid) => {
      if (valid) {
        await api.addRetrieve(formState)
        ElMessage.success('操作成功!')
        emits('submit')
      }
    })
  }

  const init = () => {
    initEnums()
    initBankEnum()
  }

  return {
    init,
    enumMap,
    submitForm,
    closeDialog,
    handleFormatBankInfo,
  }
}

export default useAddRetrieveDialog
