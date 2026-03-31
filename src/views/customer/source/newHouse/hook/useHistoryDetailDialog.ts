/*
 * @Description: 查看新房业务记录详情 dialog-hook
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-12-22 14:06:33
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2023-01-03 14:26:29
 */
import { ElMessage, ElMessageBox } from 'element-plus'
import * as api from '@/api/customer'

const useHistoryDetailDialog = () => {
  const historyDetailDialog = reactive({
    // 报备详情
    reportData: {} as any,
    // 到访详情
    visitData: {} as any,
    // 认购详情
    subscribeData: {} as any,
  })

  /**
   * 获取客源报备信息REQ
   * @param {string} id 需求id
   */
  const getDetail = async (id: string) => {
    const res: any = await api.getNewHouseReportDetail(id)
    const data = res.data || {}
    historyDetailDialog.reportData = data.guestHouseTask || {}
    historyDetailDialog.visitData = data.guestHouseTaskVisit || {}
    historyDetailDialog.subscribeData = data.guestHouseTaskSubscription || {}
  }

  const closeHistoryDetailDialog = (emits) => {
    emits('close')
  }

  return {
    getDetail,
    historyDetailDialog,
    closeHistoryDetailDialog,
  }
}

export default useHistoryDetailDialog
