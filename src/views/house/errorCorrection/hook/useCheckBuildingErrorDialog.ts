/*
 * @Description: 楼盘字典纠错 hook
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-02-17 14:41:10
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-02-17 18:05:26
 */
import * as api from '@/api/house/otherApi'
import { ElMessage } from 'element-plus'

const useCheckBuildingErrorDialog = (formState, openDialog, closeDialog) => {
  /**
   * 地图找小区回调
   * @param {*} villageData
   */
  const handleSubmitVillageMap = (villageData) => {
    //清空从楼盘字典带过来的数据
    clearFormFieldsByDictionary()

    // 来源
    formState.source = 1
    formState.coordX = villageData.lng
    formState.coordY = villageData.lat
    formState.nameVillage = villageData.address
    formState.villageAddress = villageData.address
    closeDialog('VillageMapDialog')
  }

  /**
   * 选择小区回显数据到新增表单中
   * @param {*} formatData
   * @param {*} modelValue
   */
  const handleFormatAreaData = (formatData, modelValue) => {
    //清空从楼盘字典带过来的数据
    clearFormFieldsByDictionary()

    // 区域
    formState.area = modelValue

    // 来源
    formState.source = 0

    // 小区地址
    formState.villageAddress = formatData.address

    // 区域-小区
    formState.codeVillage = formatData.villageCode
    formState.nameVillage = formatData.villageName

    // 小区经度
    formState.coordX = formatData.coordX

    // 小区纬度
    formState.coordY = formatData.coordY
  }

  /**
   * 清空从楼盘字典带过来的数据
   */
  const clearFormFieldsByDictionary = () => {
    // 区域
    formState.area = []
    // 小区地址
    formState.villageAddress = null
    // 区域-小区
    formState.codeVillage = null
    formState.nameVillage = null
    // 经度
    formState.coordX = null
    // 纬度
    formState.coordY = null
  }

  /**
   * 新增楼盘字典纠错
   * @param {*} form
   * @param {*} emits
   */
  const requestAddCheckBuildingError = async (form, emits) => {
    await api.addCheckBuildingError(form)
    ElMessage.success('操作成功!')
    emits('submit')
  }

  /**
   * 新增楼盘字典纠错
   * @param {*} form
   * @param {*} emits
   */
  const requestUpdateCheckBuildingError = async (form, emits) => {
    await api.updateCheckBuildingError(form.id, form.version, form)
    ElMessage.success('操作成功!')
    emits('submit')
  }

  /**
   * 根据id获取纠错信息
   * @param {string} listId
   */
  const initForm = async (listId: string) => {
    const res: any = await api.getCheckBuildingErrorInfo(listId)
    const data = res.data || {}
    console.log("🚀 ~ file: useCheckBuildingErrorDialog.ts:105 ~ initForm ~ data:", data)
    data.imageUrls = []
    Object.assign(formState, data)
  }

  return {
    handleSubmitVillageMap,
    handleFormatAreaData,
    requestAddCheckBuildingError,
    requestUpdateCheckBuildingError,
    initForm,
  }
}

export default useCheckBuildingErrorDialog
