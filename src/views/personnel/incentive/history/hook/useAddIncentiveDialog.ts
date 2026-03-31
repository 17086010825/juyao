/*
 * @Description: 新增奖励
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-03-30 11:29:46
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-17 21:45:27
 */
import type { Ref } from 'vue'
import type { FormInstance } from 'element-plus'
import type * as HistoryType from '@/views/personnel/incentive/history/types'
import { ElMessage, ElMessageBox } from 'element-plus'
import * as api from '@/api/personnel'
import useEnum from '@/hook/useEnum'

const { initEnum, enumMap } = useEnum()
const useAddInventiveDialog = (props, formState) => {
  const currentTime = ref(new Date().getTime())
  const inventiveDialog = reactive({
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
  function closeAddInventiveDialog(emits) {
    emits('close')
  }

  /**
   * 新增一条奖励操作
   *
   */
  const handleAdd = () => {
    formState.brokerWageAwardList.push({
      id: currentTime.value++,
      userId: null,
      userIds: [],
      idCard: null,
      awardItem: null,
      awardSum: null,
      remark: null,
    })
  }

  /**
   * 删除操作
   * @param {*} index
   */
  const handleRemove = (index, formState) => {
    formState.brokerWageAwardList.splice(index, 1)
  }

  /**
   * 新增奖励
   * @param {HistoryType.InventiveDialogForm} form
   * @param {*} emits
   */
  const requestSaveInventive = async (
    form: HistoryType.InventiveDialogForm,
    emits,
  ) => {
    await api.saveAddInventive(form)
    ElMessage.success('操作成功!')
    emits('submit')
  }

  const submitForm = async (formEl: FormInstance | undefined, emits) => {
    if (!formEl) return
    await formEl.validate((valid) => {
      if (valid) {
        console.log('params::::', formState)
        console.log(`%c params:`, `background: #222; color: #bada55`, formState)
        requestSaveInventive(formState, emits)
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
    inventiveDialog,
    closeAddInventiveDialog,
  }
}

export default useAddInventiveDialog
