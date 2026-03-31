/*
 * @Description: 带看记录 租房-添反馈 dialog-hook
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-12-02 08:02:37
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-16 13:54:46
 */
import * as api from '@/api/customer'
import { ElMessage } from 'element-plus'
import type * as CustomerType from '@/views/customer/source/take/types'

type SearchType = {
  // 房源id
  houseId: string
}

const useWriteRentFeedbackDialog = () => {
  const writeFeedbackState = reactive({
    search: {} as SearchType,
    basicData: {
      coverUrl: null,
      title: '',
      roomType: '',
      area: '',
      address: '',
      average: '',
    },
  })

  /**
   * 关闭弹窗
   */
  function closeWriteRentFeedbackDialog(emits) {
    emits('close')
  }

  /**
   * 获取租赁房源详情
   */
  const getRentHouseDetail = async (houseId: string) => {
    const res: any = await api.getRentHouseInfoById(houseId)
    const data = res.data || {}
    writeFeedbackState.basicData = {
      coverUrl: data.coverUrl,
      title: data.nameVillage,
      roomType: data.num,
      area: data.buildArea,
      address: data.address,
      average: data.monthRent,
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
    getRentHouseDetail,
    writeFeedbackState,
    requestSubmitFeedback,
    closeWriteRentFeedbackDialog,
  }
}

export default useWriteRentFeedbackDialog
