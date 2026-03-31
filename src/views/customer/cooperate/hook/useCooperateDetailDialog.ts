/*
 * @Description: 查看合作详情 dialog-hook
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-12-04 15:57:30
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-01-14 13:08:09
 */
import type { Ref } from 'vue'
import type * as CustomerType from '@/views/customer/source/management/types'
import useEnum from '@/hook/useEnum'
import * as api from '@/api/customer'

const { initEnum, enumMap } = useEnum()

const useCooperateDetailDialog = () => {
  const cooperateDetailDialog = reactive({
    basicData: {} as any,
  })
  /**
   * 关闭 弹窗
   */
  function closeCooperateDetailDialog(emits) {
    emits('close')
  }

  /**
   * 获取我接受的合作详情
   *
   * @param {string} cooperateId
   */
  const getAcceptCooperateInfo = async (cooperateId: string) => {
    const res: any = await api.getAcceptCooperateInfo(cooperateId)
    cooperateDetailDialog.basicData = res.data || {}
  }

  /**
   * 获取我发起的合作详情
   * @param {string} cooperateId
   */
  const getInitiatedCooperateInfo = async (cooperateId: string, type: number) => {
    const res: any = await api.getInitiatedCooperateInfo(cooperateId, type)
    cooperateDetailDialog.basicData = res.data || {}
  }

  return {
    cooperateDetailDialog,
    closeCooperateDetailDialog,
    getAcceptCooperateInfo,
    getInitiatedCooperateInfo,
  }
}

export default useCooperateDetailDialog
