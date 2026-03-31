/*
 * @Description: 新房 报备、到访、认购 hook
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-01-03 09:50:12
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2023-01-09 14:19:51
 */
import type { Ref } from 'vue'
import type * as NewHouseType from '@/views/house/newHouse/reportAudit/types'
import { ElMessage, ElMessageBox } from 'element-plus'
import * as api from '@/api/house/newHouse/reportVerify/index'

const useNewHouseReportDetail = () => {
  const detailState = reactive({
    // 报备详情
    guestHouseTask: {} as any,
    // 到访详情
    guestHouseTaskVisit: {} as any,
    // 认购详情
    guestHouseTaskSubscription: {} as any,
  })

  /**
   * 关闭弹窗
   */
  function closeDetailDialog(emits) {
    emits('close')
  }

  /**
   * 到访审核确认框
   * @param {CustomerType.TabTaoTableRow} row
   */
  function handleVisitVerifyConfirm(id: string, version: number, emits) {
    ElMessageBox.confirm('是否确认审核?', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    })
      .then(() => {
        requestConfirmVisitVerify(id, version, emits)
      })
      .catch()
  }

  /**
   * 列表REQ
   */
  const getDetail = async (id: string, type) => {
    const fetchFn = {
      reportAccept: api.getNewHouseAcceptanceInfo,
      reportVerify: api.getNewHouseVerifyInfo,
      visitVerify: api.getNewHouseVisitVerifyInfo,
      subscriptionVerify: api.getNewHouseSubscriptionVerifyInfo,
    }
    const res: any = await fetchFn[type](id)
    const data = res.data || {}
    detailState.guestHouseTask = data.guestHouseTask || {}
    detailState.guestHouseTaskVisit = data.guestHouseTaskVisit || {}
    detailState.guestHouseTaskSubscription = data.guestHouseTaskSubscription || {}
  }

  /**
   * 到访审核-通过
   * @param {string} id
   * @param {number} version
   */
  const requestConfirmVisitVerify = async (id: string, version: number, emits) => {
    await api.confirmVisitVerify({ id, version })
    ElMessage.success('操作成功!')
    emits('submit')
  }

  /**
   * 认购审核-通过
   * @param {string} id
   * @param {number} version
   * @param {*} emits
   */
  const handleSubscriptionVerifyConfirm = async (id: string, version: number, emits) => {
    await api.confirmSubscriptionVerify({ id, version })
    ElMessage.success('操作成功!')
    emits('submit')
  }

  return {
    detailState,
    getDetail,
    closeDetailDialog,
    handleVisitVerifyConfirm,
    handleSubscriptionVerifyConfirm,
  }
}

export default useNewHouseReportDetail
