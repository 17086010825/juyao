/*
 * @Description: 新增&修改 公共hook
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-02-14 14:56:46
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-04 08:50:32
 */
import * as api from '@/api/house/second/list'
import useValidateFormTip from '@/views/house/second/list/hook/useValidateFormTip'

const { validateVillageInAreaRangeByBuilding } = useValidateFormTip()

const useFormCommon = (
  formState,
  formConfig,
  timestamp,
  openDialog,
  closeDialog,
) => {
  /**
   * 新增电话操作
   */
  const handleAddTel = () => {
    formState.value.contacts.push({
      key: timestamp.value++,
      contactTel: null,
      ownerRelation: 1,
      isDisabled: false,
      starTel: null,
    })
  }

  /**
   * 删除电话
   * @param {*} index
   */
  const handleDeleteTel = (index) => {
    if (formState.value.contacts?.length === 1) {
      formState.value.contacts.splice(index, 1)
      formState.value.contacts = [
        {
          isDisabled: false,
          starTel: null,
          key: timestamp.value++,
          ownerRelation: 1,
          contactTel: null,
        },
      ]
    } else {
      formState.value.contacts.splice(index, 1)
    }
  }

  /**
   * 打开地图选择小区位置
   */
  const handleAddByMap = () => {
    formState.value.inputType = 1
    openDialog('VillageMapDialog')
  }

  /**
   * 地图找小区回调
   * @param {*} villageData
   */
  const handleSubmitVillageMap = (villageData) => {
    formState.value.coordX = villageData.lng
    formState.value.coordY = villageData.lat
    formState.value.address = villageData.address

    // TODO:校验手动选择的小区是否在所属商圈范围内

    closeDialog('VillageMapDialog')
  }

  /**
   * 设置公盘和私盘的展示方式
   *
   */
  const initLayout = () => {
    // 仅开启公盘,隐藏资源设置
    if (formConfig.isPublicEnable && !formConfig.isPrivateEnable) {
      formState.value.ifPublic = 2
    }

    // 仅开启私盘,隐藏资源设置
    if (formConfig.isPrivateEnable && !formConfig.isPublicEnable) {
      formState.value.ifPublic = 1
    }

    // 公盘+私盘都开启,默认选中公盘
    if (formConfig.isPrivateEnable && formConfig.isPublicEnable) {
      formState.value.ifPublic = 2
    }
  }

  /**
   * 清空从楼盘字典带过来的数据
   *
   */
  const clearFormFieldsByDictionary = () => {
    // 房源核心信息
    // 区域
    formState.value.area = []
    formState.value.address = null
    // 区域-行政区
    formState.value.codeRegion = null
    formState.value.regionName = null
    // 区域-商圈
    formState.value.codeArea = null
    formState.value.areaName = null
    // 区域-小区
    formState.value.codeVillage = null
    formState.value.nameVillage = null
    // 是否开启座栋
    formState.value.flagOpenTung = 0
    // 座栋
    formState.value.tungName = null
    // 单元号
    formState.value.unitName = null
    // 房号
    formState.value.houseName = null
    // 户室信息-室
    formState.value.numBedroom = null
    // 户室信息-厅
    formState.value.numLivingRoom = null
    // 户室信息-厨
    formState.value.numKitchen = null
    // 户室信息-卫
    formState.value.numRestRoom = null
    // 户室信息-阳台
    formState.value.numBalcony = null
    // 建筑面积
    formState.value.buildArea = null

    // 房源基本信息:
    // 房屋类型
    formState.value.houseType = null
    // 朝向
    formState.value.direction = null
    // 总楼层
    formState.value.maxFloor = null
    // 房屋梯户-几梯
    formState.value.numElevator = null
    // 房屋梯户-几户
    formState.value.numFamily = null
    // 建造年代
    formState.value.buildYear = null
    // 产权年限
    formState.value.ownershipYears = null
  }

  /**
   * 选择小区校验所选小区的商圈否在对应的商圈内
   *
   * @param {*} formatData
   * @param {*} modelValue
   */
  const handleFormatAreaData = (formatData, modelValue) => {
    console.log(
      `%c 2.是否开启座栋?${formatData.flagOpenTung === 1}`,
      `background: #222; color: #bada55`,
    )
    // 清空从楼盘字典带过来的数据
    clearFormFieldsByDictionary()

    // 重新回显楼盘字典数据
    // 区域
    formState.value.area = modelValue

    // 区域-行政区
    formState.value.codeRegion = formatData.regionCode
    formState.value.regionName = formatData.regionName

    // 区域-商圈
    formState.value.codeArea = formatData.areaCode
    formState.value.areaName = formatData.areaName

    // 区域-小区
    formState.value.codeVillage = formatData.villageCode
    formState.value.nameVillage = formatData.villageName

    // 是否开启座栋
    formState.value.flagOpenTung = formatData.flagOpenTung

    // 小区经度
    formState.value.coordX = formatData.coordX

    // 小区纬度
    formState.value.coordY = formatData.coordY

    // 小区地址
    formState.value.address = formatData.address

    // 是否临地铁
    formState.value.flagNearMetroB = formatData.flagNearMetroB

    // 校验在楼盘字典中选择的小区，是否在对应权限的商圈内
    validateVillageInAreaRangeByBuilding(openDialog, formatData.areaCode)
  }

  /**
   * 根据户室code回显小区信息
   *
   * @param {*} params
   */
  const setVillageInfo = async (params) => {
    const res: any = await api.getVillageInfoByHouseCode(params)
    const data = res.data || {}

    // 回显:单元号
    formState.value.codeUnit = data.codeUnit
    // 几梯
    formState.value.numElevator = data.numElevator
    // 几户
    formState.value.numFamily = data.numFamily
    // 建造年代
    formState.value.buildYear = data.buildYear
    // 产权年限
    formState.value.ownershipYears = data.ownershipYears
    // 户室信息-室
    formState.value.numBedroom = data.numBedroom
    // 户室信息-厅
    formState.value.numLivingRoom = data.numLivingRoom
    // 户室信息-卫
    formState.value.numRestRoom = data.numRestRoom
    // 户室信息-厨
    formState.value.numKitchen = data.numKitchen
    // 户室信息-阳台
    formState.value.numBalcony = data.numBalcony
    // 建筑面积
    formState.value.buildArea = data.buildArea
  }

  /**
   * 选择座栋回显座栋信息
   *
   * @param {*} row
   */
  const handleSubmitCheckTungDialog = (row) => {
    // 回显:座栋号
    formState.value.tungName = row.tung.name
    formState.value.codeTung = row.tung.code

    // 回显:单元号
    formState.value.unitName = row.unit.name
    formState.value.codeUnit = row.unit.code

    // 回显:户室
    formState.value.houseName = row.room.name
    formState.value.codeHouse = row.room.code

    // 最大楼层
    formState.value.maxFloor = row.maxFloor

    // 最小楼层(清空)
    formState.value.floor = null

    setVillageInfo({ houseCode: row.room.code })
    closeDialog('CheckTungDialog')
  }

  return {
    initLayout,
    handleAddTel,
    handleDeleteTel,
    handleAddByMap,
    handleFormatAreaData,
    handleSubmitVillageMap,
    handleSubmitCheckTungDialog,
    clearFormFieldsByDictionary,
  }
}

export default useFormCommon
