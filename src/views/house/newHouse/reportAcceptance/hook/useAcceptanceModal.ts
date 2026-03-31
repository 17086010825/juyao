/*
 * @Description: 新房报备受理 modal-hook
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-12-30 15:54:48
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2023-01-02 10:32:29
 */
import type { Ref } from 'vue'
import type * as NewHouseType from '@/views/house/newHouse/reportAcceptance/types'
import { ElMessage } from 'element-plus'
import * as api from '@/api/house/newHouse/reportVerify/index'

const useAcceptanceModal = () => {
  const acceptanceModal = reactive({
    // 受理详情
    basicData: {} as any,
  })

  /**
   * 关闭受理窗口
   */
  function closeAcceptanceModal(emit) {
    emit('close')
  }

  /**
   * 获取受理详情REQ
   */
  const getAcceptanceInfo = async (id: string) => {
    const res: any = await api.getNewHouseAcceptanceInfo(id)
    acceptanceModal.basicData = res.data || {}
  }

  return {
    acceptanceModal,
    getAcceptanceInfo,
    closeAcceptanceModal,
  }
}

export default useAcceptanceModal
