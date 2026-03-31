/*
 * @Description: 写房评-买二手
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-29 10:01:58
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-16 13:40:45
 */
import type * as CustomerType from '@/views/customer/source/take/types'
import { ElMessage } from 'element-plus'
import * as api from '@/api/customer'

type SearchType = {
  // 房源id
  houseId: string
}

const useWriteSecondEvaluateDialog = () => {
  const writeEvaluateState = reactive({
    search: {} as SearchType,
    basicData: {
      coverUrl: '',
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
  function closeWriteSecondEvaluateDialog(emits) {
    emits('close')
  }

  /**
   * 获取二手房源详情
   * @param {string} houseId 房源id
   */
  const getSecondHouseDetail = async (houseId: string) => {
    const res: any = await api.getSecondHouseInfoById(houseId)
    const data = res.data || {}
    console.log('🚀 ~ file: useWriteSecondEvaluateDialog.ts:47 ~ data', data)
    writeEvaluateState.basicData = {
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
   * @param {CustomerType.WriteEvaluateForm} form
   */
  const requestSubmitEvaluate = async (form: CustomerType.WriteEvaluateForm, emits) => {
    console.log('params:::', form)
    await api.saveWriteEvaluate(form.lookId, form.houseId, form)
    ElMessage.success('操作成功!')
    emits('submit')
  }

  return {
    getSecondHouseDetail,
    writeEvaluateState,
    requestSubmitEvaluate,
    closeWriteSecondEvaluateDialog,
  }
}

export default useWriteSecondEvaluateDialog
