/*
 * @Description: 编辑罚款记录
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-04-03 15:17:21
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-12 20:10:26
 */
import type { Ref } from 'vue'
import type { FormInstance } from 'element-plus'
import { ElMessage } from 'element-plus'
import * as api from '@/api/personnel'
import useEnum from '@/hook/useEnum'

const { initEnum, enumMap } = useEnum()
const useEditPenaltyDialog = (props, formState) => {
  // 初始化下拉配置项
  async function initEnums() {
    await initEnum()
  }

  /**
   * 关闭 弹窗
   * @param {*} emits
   */
  function closeEditPenaltyDialog(emits) {
    emits('close')
  }

  /**
   * 更新 罚款信息
   * @param {(FormInstance | undefined)} formEl
   * @param {*} emits
   */
  const submitForm = async (formEl: FormInstance | undefined, emits) => {
    if (!formEl) return
    await formEl.validate(async (valid) => {
      if (valid) {
        await api.updatePenalty(formState.id, formState)
        ElMessage.success('操作成功!')
        emits('submit')
      }
    })
  }

  /**
   * 初始化
   */
  const init = async () => {
    initEnums()
    const res: any = await api.getPenaltyDetail(props.listId)
    const data = res.data || {}
    Object.assign(formState, data)
  }

  return {
    init,
    initEnums,
    enumMap,
    submitForm,
    closeEditPenaltyDialog,
  }
}

export default useEditPenaltyDialog
