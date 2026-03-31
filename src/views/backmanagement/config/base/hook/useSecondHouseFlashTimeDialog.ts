/*
 * @Author: bowen
 * @Date: 2023-01-30 14:15:50
 * @LastEditors: bowen
 * @LastEditTime: 2023-01-30 14:20:10
 * @Description: 限时/闪卖
 */

import { ElMessage } from 'element-plus'
import * as api from '@/api/backmanagement'

const useDialog = () => {
  const configState = reactive({
    configInfo: {} as any,
  })

  /**
   * 关闭资源配置dialog
   */
  function closeDialog(emits) {
    emits('close')
  }

  /**
   * 根据模块类型获取配置信息
   * @param {string} moduleType
   */
  const requestConfigInfo = async (moduleType: string) => {
    const res: any = await api.getAssetsConfigInfo(moduleType)
    configState.configInfo = res.data || {}
  }

  /**
   * @description: 保存配置
   * @param {*} id
   * @param {object} form
   * @param {*} emits
   * @return {*}
   */
  const saveConfig = async (id, form: object, emits) => {
    await api.saveFlashConfig(id, form)
    ElMessage.success('操作成功!')
    emits('submit')
  }

  return {
    configState,
    requestConfigInfo,
    saveConfig,
    closeDialog,
  }
}

export default useDialog
