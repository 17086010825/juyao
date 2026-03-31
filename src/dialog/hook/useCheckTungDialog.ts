/*
 * @Description: 公共dialog:选择座栋 hook
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-02-10 10:05:44
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-02-10 11:17:11
 */
import * as commonApi from '@/api/common'

const useCheckTungDialog = (props, emits) => {
  const checkTungDialog = reactive({
    // 当前选中的座栋索引
    tungActive: 0,
    // 当前选中的单元名称索引
    unitActive: 0,
    // 座栋和单元list
    tungAndUnitList: [],
    // 单元list
    unitList: [],
    // 户室列表
    roomList: [],
    // 最大楼层
    maxFloor: '',
  })

  /**
   * 初始化
   */
  async function init() {
    const paramsId = props.paramsType === 'houseId' ? props.houseId : props.villageCode
    const fetchFn = {
      // 根据房源id获取座栋号
      houseId: requestTungAndUnitByHouseId,
      // 根据小区code获取座栋号
      villageCode: requestTungAndUnitByVillageCode,
    }

    // 获取座栋和单元
    await fetchFn[props.paramsType](paramsId)

    // 根据单元获取房号
    await requestRoomListByTungUnit(checkTungDialog.unitList[0]?.code)
  }

  /**
   * 点击座栋，默认查询该座栋下的第一个单元所对应的房号列表
   * @param {*} row
   * @param {*} index
   */
  function handleClickTung(row, index) {
    checkTungDialog.unitList = row.children
    checkTungDialog.tungActive = index
    checkTungDialog.unitActive = 0
    requestRoomListByTungUnit(row.children[0].code)
  }

  /**
   * 点击单元获取该单元下的户室列表
   * @param {*} row
   * @param {*} index
   */
  function handleClickUnit(row, index) {
    checkTungDialog.unitActive = index
    requestRoomListByTungUnit(row.code)
  }

  /**
   * 点击房号回调参数
   * @param {*} row
   * @param {*} subRow
   */
  function handleClickRoom(row, subRow) {
    const findTung = checkTungDialog.tungAndUnitList[checkTungDialog.tungActive] || {}
    const findUnit = checkTungDialog.unitList[checkTungDialog.unitActive] || {}

    emits('submit', {
      tung: findTung,
      unit: findUnit,
      room: subRow,
      maxFloor: row.maxFloor,
    })
  }

  /**
   * 关闭弹窗回调
   * @param {*} emits
   */
  function closeCheckTungDialog(emits) {
    emits('close')
  }

  /**
   * 获取户室列表
   * @param {string} code
   */
  const requestRoomListByTungUnit = async (code: string) => {
    const res: any = await commonApi.commonRoomList(encodeURI(encodeURI(code)))
    checkTungDialog.roomList = res.data || []
  }

  /**
   * 根据houseId获取座栋和单元号
   * @param {string} houseId
   */
  const requestTungAndUnitByHouseId = async (houseId: string) => {
    const res: any = await commonApi.commonTungAndUnitByHouseId(houseId)
    const list = res.data || []
    if (list.length > 0) {
      checkTungDialog.tungAndUnitList = list
      checkTungDialog.unitList = list[0].children || []
    }
  }

  /**
   * 根据villageCode获取座栋和单元号
   * @param {string} villageCode
   */
  const requestTungAndUnitByVillageCode = async (villageCode: string) => {
    const res: any = await commonApi.commonTungAndUnitByVillageCode(villageCode)
    const list = res.data || []
    if (list.length > 0) {
      checkTungDialog.tungAndUnitList = list
      checkTungDialog.unitList = list[0].children || []
    }
  }

  return {
    init,
    checkTungDialog,
    handleClickTung,
    handleClickUnit,
    handleClickRoom,
    closeCheckTungDialog,
  }
}

export default useCheckTungDialog
