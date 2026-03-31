/*
 * @Description: 写房评-租房
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-12-01 09:11:30
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-16 13:47:53
 */
import type * as CustomerType from '@/views/customer/source/take/types'
import { ElMessage } from 'element-plus'
import * as api from '@/api/customer'

type SearchType = {
  // 房源id
  houseId: string
}

const useWriteRentEvaluateDialog = () => {
  const writeEvaluateState = reactive({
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
  function closeWriteRentEvaluateDialog(emits) {
    emits('close')
  }

  /**
   * 获取租赁房源详情
   */
  const getDetail = async (houseId: string) => {
    console.log('search params:', writeEvaluateState.search)
    const res: any = await api.getRentHouseInfoById(houseId)
    const data = res.data || {}
    writeEvaluateState.basicData = {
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
   * @param {CustomerType.WriteEvaluateForm} form
   */
  const requestSubmitEvaluate = async (form: CustomerType.WriteEvaluateForm, emits) => {
    await api.saveWriteEvaluate(form.lookId, form.houseId, form)
    ElMessage.success('操作成功!')
    emits('submit')
  }

  return {
    getDetail,
    writeEvaluateState,
    requestSubmitEvaluate,
    closeWriteRentEvaluateDialog,
  }
}

export default useWriteRentEvaluateDialog
