/*
 * @Description: 编辑奖励记录
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-04-03 15:32:22
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-12 16:06:14
 */
import type { Ref } from 'vue'
import type { FormInstance } from 'element-plus'
import { ElMessage, ElMessageBox } from 'element-plus'
import * as api from '@/api/personnel'
import useEnum from '@/hook/useEnum'

const { initEnum, enumMap } = useEnum()
const useEditIncentiveDialog = (props, formState) => {
  // 初始化下拉配置项
  async function initEnums() {
    await initEnum()
  }

  /**
   * 关闭弹窗
   * @param {*} emits
   */
  function closeEditIncentiveDialog(emits) {
    emits('close')
  }

  /**
   * 更新奖励信息
   *
   * @param {(FormInstance | undefined)} formEl
   * @param {*} emits
   */
  const submitForm = async (formEl: FormInstance | undefined, emits) => {
    if (!formEl) return
    await formEl.validate(async (valid) => {
      if (valid) {
        console.log('params::::', formState)
        await api.updateIncentive(formState.id, formState)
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
    const res: any = await api.getIncentiveDetail(props.listId)
    const data = res.data || {}
    Object.assign(formState, data)
  }

  return {
    init,
    initEnums,
    enumMap,
    submitForm,
    closeEditIncentiveDialog,
  }
}

export default useEditIncentiveDialog
