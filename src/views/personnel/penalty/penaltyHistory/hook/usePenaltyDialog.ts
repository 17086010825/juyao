/*
 * @Description: 新增罚款
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-04-03 09:52:05
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-12 19:39:24
 */
import type { Ref } from 'vue'
import type { FormInstance } from 'element-plus'
import type * as PenaltyType from '@/views/personnel/penalty/penaltyHistory/types'
import { ElMessage, ElMessageBox } from 'element-plus'
import * as api from '@/api/personnel'
import useEnum from '@/hook/useEnum'

const { initEnum, enumMap } = useEnum()
const usePenaltyDialog = (props, formState) => {
  const currentTime = ref(new Date().getTime())
  const penaltyDialog = reactive({
    addList: [],
  })

  // 初始化下拉配置项
  async function initEnums() {
    await initEnum()
  }

  /**
   * 关闭 弹窗
   * @param {*} emits
   */
  function closePenaltyDialog(emits) {
    emits('close')
  }

  /**
   * 新增一条奖励操作
   *
   */
  const handleAdd = () => {
    formState.list.push({
      id: currentTime.value++,
      userId: null,
      userIds: [],
      idCard: null,
      fineItem: null,
      fineSum: null,
      paymentWay: null,
      remark: null,
    })
  }

  /**
   * 删除操作
   * @param {*} index
   */
  const handleRemove = (index, formState) => {
    formState.list.splice(index, 1)
  }

  /**
   * 更新罚款信息
   * @param {Customer.UpdatePartnerForm} form
   */
  const requestUpdatePenalty = async (
    form: PenaltyType.PenaltyDialogForm,
    emits,
  ) => {
    await api.updatePenalty(form.id, form.version, form)
    ElMessage.success('操作成功!')
    emits('submit')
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
        await api.savePenalty(formState)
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
    handleAdd()
  }

  return {
    init,
    initEnums,
    enumMap,
    submitForm,
    handleAdd,
    handleRemove,
    penaltyDialog,
    requestUpdatePenalty,
    closePenaltyDialog,
  }
}

export default usePenaltyDialog
