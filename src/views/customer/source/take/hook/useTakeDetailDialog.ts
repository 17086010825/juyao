/*
 * @Description: 带看详情dialog-hook
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-28 16:16:46
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2023-02-02 16:33:32
 */
import * as api from '@/api/customer'

type SearchType = {
  // 约看id
  id: string
  guestId: string
  demandId: string
}

const useTakeDetailDialog = () => {
  const takeDetailState = reactive({
    basicData: {} as any,
  })
  /**
   * 关闭弹窗
   */
  function closeTakeDetailDialog(emits) {
    emits('close')
  }

  /**
   * 获取带看详情
   * @param {string} bookId
   */
  const getDetail = async (bookId: string) => {
    const res: any = await api.getCustomerTakeInfo(bookId)
    const data = res.data || {}
    takeDetailState.basicData = data
  }

  return {
    getDetail,
    takeDetailState,
    closeTakeDetailDialog,
  }
}

export default useTakeDetailDialog
