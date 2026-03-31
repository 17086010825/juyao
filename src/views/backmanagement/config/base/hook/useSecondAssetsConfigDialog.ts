/*
 * @Description: 基础配置-资源配置 hook
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-01-17 17:27:13
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-01-18 15:45:30
 * @FilePath: \juyao-platform\src\views\backmanagement\config\base\hook\useSecondAssetsConfigDialog.ts
 */
import type { Ref } from 'vue'
import type * as ConfigType from '@/views/backmanagement/config/base/types'
import { ElMessage } from 'element-plus'
import * as api from '@/api/backmanagement'
import useEnum from '@/hook/useEnum'

const { initEnum, initRoleEnum, enumMap } = useEnum()

const useSecondAssetsConfigDialog = () => {
  const configState = reactive({
    configInfo: {},
  })

  /**
   * 关闭资源配置dialog
   */
  function closeSecondAssetsConfigDialog(emits) {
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
   * 设置资源配置
   * @param {*} type 模块名称
   * @param {*} version 版本号
   * @param {ConfigType.SecondAssetsConfigForm} form
   * @param {*} emits
   */
  const requestSaveAssetsConfig = async (id, form: ConfigType.SecondAssetsConfigForm, emits) => {
    await api.saveSecondAssetsConfig(id, form)
    ElMessage.success('操作成功!')
    emits('submit')
  }

  return {
    enumMap,
    initEnums,
    configState,
    requestConfigInfo,
    requestSaveAssetsConfig,
    closeSecondAssetsConfigDialog,
  }
}

export default useSecondAssetsConfigDialog
