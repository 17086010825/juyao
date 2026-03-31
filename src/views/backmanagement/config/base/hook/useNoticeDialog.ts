/*
 * @Author: bowen
 * @Date: 2023-01-30 08:28:51
 * @LastEditors: bowen
 * @LastEditTime: 2023-04-25 09:05:45
 * @Description: 辅助模块-通知公告配置
 */

import type * as ConfigType from '@/views/backmanagement/config/base/types'
import { ElMessage } from 'element-plus'
import * as api from '@/api/backmanagement'
import useEnum from '@/hook/useEnum'

const { initEnum, initRoleEnum, enumMap } = useEnum()

const useConfigDialog = () => {
  const configState = reactive({
    configInfo: {
      noticeNum: '',
      timeNum: '',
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
  const saveConfig = async (id, form: Object, emits: any) => {
    await api.noticeConfig(id, form)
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
