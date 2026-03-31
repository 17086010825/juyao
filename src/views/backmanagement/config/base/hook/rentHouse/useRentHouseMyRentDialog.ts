/*
 * @Author: bowen
 * @Date: 2023-01-30 10:02:17
 * @LastEditors: bowen
 * @LastEditTime: 2023-03-10 13:14:57
 * @Description: 租赁-设置我租房源关键信息配置
 */

import { ElMessage } from 'element-plus'
import * as api from '@/api/backmanagement'
import useEnum from '@/hook/useEnum'

const { initEnum, initRoleEnum, enumMap } = useEnum()

const useConfigDialog = () => {
  const configState = reactive({
    configInfo: {
      protectionDay: '',
    },
  })

  /**
   * 关闭资源配置dialog
   */
  function closeDialog(emits) {
    emits('close')
  }

  // 初始化下拉配置项
  async function initEnums() {
    await initEnum()
    await initRoleEnum()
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
   * @description:保存
   * @param {*} id
   * @param {ConfigType} form
   * @param {*} emits
   * @return {*}
   */
  const saveConfig = async (id, form: any, emits) => {
    await api.saveRentProtectionConfig(id, { protectionDay: Number(form.protectionDay) })
    ElMessage.success('操作成功!')
    emits('submit')
  }

  return {
    enumMap,
    initEnums,
    configState,
    requestConfigInfo,
    saveConfig,
    closeDialog,
  }
}

export default useConfigDialog
