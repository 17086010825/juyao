/*
 * @Description: 二手房源列表
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-02-02 18:04:53
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-02-16 13:37:03
 */
import { ElMessageBox } from 'element-plus'
import type { TabsPaneContext } from 'element-plus'
import * as api from '@/api/house/second/list'
import useEnum from '@/hook/useEnum'
import useDialog from '@/hook/useDialog'
import { useSecondFormStore } from '@/views/house/second/list/store/useSecondFormStore'

const { initEnum, enumMap } = useEnum()
const { formConfig, setFormConfig } = useSecondFormStore()
const { dialog, openDialog, closeDialog } = useDialog()

const useSecondList = () => {
  const activeTab = ref('TabAll')

  function handleTabClick(tab: TabsPaneContext) {
    console.log('handleTabClick::::', tab.paneName)
    activeTab.value = `${tab.paneName}`
  }

  // 选择房屋用途后，打开新增房源弹窗
  const handleCheckedHousePurpose = (purpose) => {
    closeDialog('SelectSecondHousePurposeDialog')
    openDialog('SecondHouseDialog', { purpose, type: 'add' })
  }

  /**
   * 新增房源前校验相关限制信息
   */
  const handleAddHouseBeforeValidate = async () => {
    // 判断当前登录人是否可以新增房源
    await requestAddHouseBeforeValidate()
    if (!formConfig.isAddEnable) return

    // 打开选择用途弹窗
    openDialog('SelectSecondHousePurposeDialog', {
      enums: enumMap,
    })
  }

  /**
   * 是否弹新增房源限制框
   */
  const requestAddHouseBeforeValidate = async () => {
    const res: any = await api.addSecondHouseBeforeValidate()
    const data = res.data || {}
    if (!data.flagSucceed) {
      const errorMsg = data.errorHint || '您的房源维护数量已达上限(60套)'
      openDialog('SecondHouseTipDialog', { msg: errorMsg })
      return
    }

    // 设置表单配置
    setFormConfig({
      isAddEnable: true,
      isPublicEnable: data.flagPublic === 1,
      isPrivateEnable: data.flagPrivate === 1,
      publicMax: data.publicMax,
      isPublicCount: data.isPublicCount,
      privateMax: data.privateMax,
      isPrivateCount: data.isPrivateCount,
    })
  }

  // 初始化下拉配置项
  async function initEnums() {
    await initEnum()
  }

  return {
    activeTab,
    enumMap,
    initEnums,
    dialog,
    openDialog,
    closeDialog,
    handleTabClick,
    handleAddHouseBeforeValidate,
    handleCheckedHousePurpose,
  }
}

export default useSecondList
