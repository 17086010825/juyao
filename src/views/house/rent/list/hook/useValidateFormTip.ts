/*
 * @Description: 租赁房源新增：校验信息
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-02-14 14:34:44
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-22 08:47:13
 */
import { AnyARecord } from 'dns'
import * as api from '@/api/house/rent/list'
import { useRentFormStore } from '@/views/house/rent/list/store/useRentFormStore'

const { setFormConfig } = useRentFormStore()

interface validateData {
  positionX: number
  positionY: number
  villageName: string
}

const typeDict = {
  1: '坐标不在楼盘字典商圈范围内',
  2: '小区名在楼盘字典存在',
  3: '商圈不在部门主营商圈内',
}

const useValidateFormTip = () => {
  /**
   * 验证业主联系电话判断是否重复
   * @param {*} openDialog
   * @param {string} tel
   */
  const validateHouseContact = async (tel: string, openDialog) => {
    if (tel.length !== 11) {
      return
    }
    const res: any = await api.validateTelRepeat({ phone: tel })
    console.log(
      `%c 手机号验重情况:是否重复?${res.data?.flagVerify};重复电话号>>`,
      `background: #222; color: #bada55`,
      res.data?.codeDeals,
    )
    if (res.data?.flagVerify) {
      const repeatDealCodes = res.data?.codeDeals || []
      const text = `联系电话在系统中存在,房源编号:${repeatDealCodes.join(',')}`
      openDialog('SecondHouseTipDialog', { msg: text })
    }
  }

  /**
   * 新增房源前验证是否重盘
   */
  const validateVillageRepeatVBeforeSubmit = async (
    openDialog,
    villageData,
    callBackFn,
  ) => {
    const res: any = await api.validateVillageRepeat(villageData)
    const data = res.data || {}
    console.log(
      `%c 重盘验证情况:是否重盘?${data.flagHeavyEdge};重盘原因>>`,
      `background: #222; color: #bada55`,
      data,
    )
    if (data.flagHeavyEdge) {
      openDialog('VillageAndTelRepeatDialog', { ...data })
    } else {
      callBackFn()
    }
  }

  /**
   * 校验在楼盘字典中选择的小区，是否在对应权限的商圈内
   * @param {*} openDialog ref
   * @param {*} areaCode 商圈code
   * @param {*} callBackFn
   */
  const validateVillageInAreaRangeByBuilding = async (openDialog, areaCode) => {
    const res: any = await api.validateVillageInAreaRangeByBuilding({
      areaCode,
    })
    console.log(
      `%c [楼盘字典]校验情况:是否在所属商圈内?${res.data}`,
      `background: #222; color: #bada55`,
    )
    setFormConfig({ isNextDisabled: !res.data })

    if (!res.data) {
      openDialog('RentHouseTipDialog', {
        msg: '该小区不在您的维护范围内,无法维护',
      })
    }
  }

  /**
   * 验证手动选择的小区是否在所属商圈范围内
   *
   * @param {*} openDialog
   * @param {validateData} row
   * @return {*}
   */
  const validateAreaRangeByManual = async (openDialog, row: validateData) => {
    const res: any = await api.validateAreaRangeByManual(row)
    const data = res.data || {}

    console.log(
      `%c [手动选小区]校验情况:是否在商圈内?${data.flagVerify}`,
      `background: #222; color: #bada55`,
    )

    if (data.flagVerify) {
      return {
        // 商圈编码
        codeArea: res.data?.codeArea,
        areaName: res.data?.areaName,
        // 行政区编码
        codeRegion: res.data?.codeRegion,
        regionName: res.data?.regionName,
      }
    } else {
      // 提示
      openDialog('RentHouseTipDialog', { msg: typeDict[data.verifyType] })
      return null
    }
  }

  /**
   * 开盘前校验 是否可以操作开盘
   *
   * @param {*} openDialog Ref<useDialog>
   * @param {*} houseId 房源id
   */
  const validateOpenHouse = async (openDialog, houseId, callback) => {
    const res: any = await api.validateOpenHouseByRent(houseId)
    const data = res.data || {}
    console.log(
      `%c [开盘前校验]校验情况:是否可以开盘?${data.flagSucceed};
      小区是否需要修改${data.flagEditVillage};
      座栋是否需要修改${data.flagEditTung};`,
      `background: #222; color: #bada55`,
    )
    if (data.flagSucceed) {
      callback(res.data)
    } else {
      // 提示
      openDialog('RentHouseTipDialog', { msg: data.errorHint })
    }
  }

  return {
    validateOpenHouse,
    validateAreaRangeByManual,
    validateHouseContact,
    validateVillageRepeatVBeforeSubmit,
    validateVillageInAreaRangeByBuilding,
  }
}

export default useValidateFormTip
