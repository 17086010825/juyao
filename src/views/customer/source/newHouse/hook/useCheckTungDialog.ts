/*
 * @Description: 选择座栋 hook
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-01-05 13:12:52
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-16 19:44:45
 */
import { ElMessage, ElMessageBox } from 'element-plus'
import type * as CustomerType from '@/views/customer/source/newHouse/types'
import * as api from '@/api/customer'
import * as commonApi from '@/api/common'
import useEnum from '@/hook/useEnum'

const { initEnum, enumMap } = useEnum()
const useCheckTungDialog = () => {
  const checkTungDialog = reactive({
    // 座栋和单元list
    tungAndUnitList: [],
    // 单元list
    unitList: [],
    // 户室列表
    roomList: [],
    // 最大楼层
    maxFloor: '',
  })

  function closeCheckTungDialog(emits) {
    emits('close')
  }

  /**
   * 获取户室列表
   * @param {string} code
   */
  const requestRoomListByTungUnit = async (code: string) => {
    const res: any = await commonApi.commonRoomList(code)
    checkTungDialog.roomList = res.data || []
  }

  /**
   * 获取座栋和单元号
   * @param {string} houseId
   */
  const requestTungAndUnitList = async (houseId: string) => {
    const res: any = await commonApi.commonTungAndUnitByHouseId(houseId)
    const list = res.data || []
    if (list.length > 0) {
      checkTungDialog.tungAndUnitList = list
      checkTungDialog.unitList = list[0].children || []
    }
  }

  return {
    checkTungDialog,
    closeCheckTungDialog,
    requestTungAndUnitList,
    requestRoomListByTungUnit,
  }
}

export default useCheckTungDialog
