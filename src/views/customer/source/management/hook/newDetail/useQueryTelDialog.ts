/*
 * @Description: 查询客户电话dialog hook
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-23 11:19:13
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-05 16:02:43
 */
import * as api from '@/api/customer'

const useQueryTelDialog = () => {
  const telList = ref([])

  /**
   * 关闭 弹窗
   *
   * @param {*} emits
   */
  function closeQueryTelDialog(emits) {
    emits('close')
  }

  /**
   * 获取客源电话信息
   * @param {string} guestId 客源id
   */
  const requestCustomerTel = async (guestId: string) => {
    const res: any = await api.getCustomerTel(guestId)
    telList.value = res.data || []
  }

  /**
   * 获取客源实际电话号
   * @param {*} telId
   */
  const handleQueryRealTel = async (telId) => {
    const res: any = await api.getCustomerRealTel(telId)
    const findIndex = telList.value.findIndex((v) => v.id === telId)
    telList.value[findIndex].guestTel = res.data
  }

  return {
    telList,
    requestCustomerTel,
    closeQueryTelDialog,
    handleQueryRealTel,
  }
}

export default useQueryTelDialog
