/*
 * @Description: 发起合作dialog
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-22 16:01:50
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-01-14 15:41:35
 */
import type { Ref } from 'vue'
import type * as CustomerType from '@/views/customer/source/management/types'
import { ElMessage, ElMessageBox } from 'element-plus'
import * as api from '@/api/customer'
import useEnum from '@/hook/useEnum'

const { initEnum, enumMap } = useEnum()
const usePartnerDialog = () => {
  const partnerDialog = reactive({
    // 客源信息
    guestInfo: {} as any,
    // 自留比例最大值
    achievementRatioMax: null,
    // 发起合作详情
    cooperateData: {} as any,
  })

  // 初始化下拉配置项
  async function initEnums() {
    await initEnum()
  }

  /**
   * 关闭 弹窗
   * @param {*} emits
   */
  function closePartnerDialog(emits) {
    emits('close')
  }

  /**
   * 获取客源+需求信息
   * @param {string} guestId 客源id
   */
  const requestCooperateInfo = async (guestId: string) => {
    const res: any = await api.getCustomerCooperateInfo(guestId)
    const data = res.data || {}
    partnerDialog.guestInfo = data.guestInfo || {}
    partnerDialog.achievementRatioMax = data.achievementRatioMax
  }

  // 获取合作详情
  const requestCooperateDetailInfo = async (id: string) => {
    const res: any = await api.getCooperateDetailInfo(id)
    const data = res.data || {}
    partnerDialog.cooperateData = res.data || {}
    partnerDialog.achievementRatioMax = data.achievementRatioMax
    // 客源信息
    partnerDialog.guestInfo = {
      guestName: data.guestName,
      details: data.details || [],
    }
  }

  /**
   * 保存合作客REQ
   * @param {CustomerType.PartnerDialogForm} form
   * @param {*} emits
   */
  const requestSavePartner = async (form: CustomerType.PartnerDialogForm, emits) => {
    await api.saveStartPartner(form)
    ElMessage.success('操作成功!')
    emits('submit')
  }

  /**
   * 更新合作客信息
   * @param {Customer.UpdatePartnerForm} form
   */
  const requestUpdatePartner = async (form: CustomerType.UpdatePartnerForm, emits) => {
    await api.updatePartnerInfo(form.id, form.version, form)
    ElMessage.success('操作成功!')
    emits('submit')
  }

  return {
    initEnums,
    enumMap,
    partnerDialog,
    requestCooperateInfo,
    requestCooperateDetailInfo,
    requestSavePartner,
    requestUpdatePartner,
    closePartnerDialog,
  }
}

export default usePartnerDialog
