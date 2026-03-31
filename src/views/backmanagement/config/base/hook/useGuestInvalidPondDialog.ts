/*
 * @Description: 客源无效池池配置
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-03-05 11:21:16
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-05 11:23:42
 */
import type * as ConfigType from '@/views/backmanagement/config/base/types'
import { ElMessage } from 'element-plus'
import * as api from '@/api/backmanagement'
import useEnum from '@/hook/useEnum'

const useGuestInvalidPondDialog = () => {
  const configState = reactive({
    configInfo: {} as ConfigType.PureGuestTaobaoPondForm,
  })

  /**
   * 关闭dialog
   */
  function closeGuestInvalidPondDialog(emits) {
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
   * 更新
   * @param {*} type 模块名称
   * @param {*} version 版本号
   * @param {ConfigType.GuestInvalidPondForm} form
   * @param {*} emits
   */
  const requestSaveGuestInvalidPondConfig = async (id, form: ConfigType.GuestInvalidPondForm, emits) => {
    await api.saveGuestInvalidPondConfig(id, form)
    ElMessage.success('操作成功!')
    emits('submit')
  }

  return {
    configState,
    requestConfigInfo,
    requestSaveGuestInvalidPondConfig,
    closeGuestInvalidPondDialog,
  }
}

export default useGuestInvalidPondDialog
