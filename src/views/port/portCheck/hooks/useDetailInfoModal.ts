/*
 * @Author: bowen
 * @Date: 2022-09-16 13:06:56
 * @LastEditors: sunye 1296890136@qq.com
 * @LastEditTime: 2022-11-07 15:19:12
 * @Description: 详情
 */
import { applyQueryById } from '@/api/port'
const useDetailInfoModal = () => {
  const modal = reactive({
    visible: false,
  })
  // 详情
  const detail = reactive({
    visible: false,
    portBingVO: {
      wageDeals: [],
      fractureDetail: [],
      fineDetails: [],
      loanDetails: [],
      portDetails: [],
    },
  })

  const handleDetail = (id) => {
    applyQueryById(id).then((res: any) => {
      detail.portBingVO = res.data
      modal.visible = true
    })
  }
  return {
    detailInfoModal: modal,
    detailInfo: detail,
    handleDetail,
  }
}
export default useDetailInfoModal
