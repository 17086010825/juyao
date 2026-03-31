/*
 * @Description: 带看记录 买二手-写反馈 dialog-hook
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-29 11:08:25
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2023-02-02 15:59:41
 */
import * as api from '@/api/customer'
import { ElMessage } from 'element-plus'
import type * as CustomerType from '@/views/customer/source/take/types'

type SearchType = {
  // 房源id
  houseId: string
}

const useWriteSecondFeedbackDialog = () => {
  const writeFeedbackState = reactive({
    search: {} as SearchType,
    basicData: {
      coverUrl: null,
      title: '',
      score: '',
      roomType: '',
      area: '',
      address: '',
      total: '',
      average: '',
    },
  })

  /**
   * 关闭弹窗
   */
  function closeWriteSecondFeedbackDialog(emits) {
    emits('close')
  }

  /**
   * 获取二手房源详情
   * @param {string} houseId 房源id
   */
  const getSecondHouseDetail = async (houseId: string) => {
    const res: any = await api.getSecondHouseInfoById(houseId)
    const data = res.data || {}
    writeFeedbackState.basicData = {
      coverUrl: data.coverUrl,
      title: data.nameVillage,
      score: data.houseScore,
      roomType: data.num,
      area: data.buildArea,
      address: data.address,
      total: data.priceSell,
      average: data.priceAverage,
    }
  }

  /**
   * 写房评
   * @param {CustomerType.WriteFeedbackForm} form
   */
  const requestSubmitFeedback = async (form: CustomerType.WriteFeedbackForm, emits) => {
    console.log('params:::', form)
    await api.saveWriteFeedback(form.id, form.version, form)
    ElMessage.success('操作成功!')
    emits('submit')
  }

  return {
    getSecondHouseDetail,
    writeFeedbackState,
    requestSubmitFeedback,
    closeWriteSecondFeedbackDialog,
  }
}

export default useWriteSecondFeedbackDialog
