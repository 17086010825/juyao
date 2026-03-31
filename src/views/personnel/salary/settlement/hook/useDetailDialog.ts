/*
 * @Description:业绩工资明细
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-04-10 16:40:09
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-20 08:16:12
 */
import { ElMessage } from 'element-plus'
import * as api from '@/api/salary'
import type * as SettlementType from '@/views/personnel/salary/settlement/types'

const useDetailDialog = () => {
  const detailState = reactive({
    intermediateList: [],
  })
  /**
   * 关闭弹窗
   * @param {*} emits
   */
  function closeDetailDialog(emits) {
    emits('close')
  }

  /**
   * 中介类&金融类&限时闪卖类 工资明细
   * @param {string} id
   */
  const getIntermediateList = async (id: string) => {
    const res: any = await api.getIntermediateList(id)
    const data = res.data || {}
    detailState.intermediateList = data.list || []
  }

  /**
   * 封盘费用返还
   * @param {string} id
   */
  const getReturnList = async (id: string) => {
    const res: any = await api.getReturnList(id)
    const data = res.data || {}
    detailState.intermediateList = data.list || []
  }

  /**
   * 罚款
   * @param {string} id
   */
  const getPenaltyList = async (id: string) => {
    const res: any = await api.getSettlePenaltyList(id)
    const data = res.data || {}
    detailState.intermediateList = data.list || []
  }


  /**
   * 奖励
   * @param {string} id
   */
  const getIncentiveList = async (id: string) => {
    const res: any = await api.getSettleIncentiveList(id)
    const data = res.data || {}
    detailState.intermediateList = data.list || []
  }

  /**
   * 借款
   * @param {string} id
   */
  const getBorrowList = async (id: string) => {
    const res: any = await api.getSettleBorrowList(id)
    const data = res.data || {}
    detailState.intermediateList = data.list || []
  }

  /**
   * 收款
   * @param {string} id
   */
  const getPayeeList = async (id: string) => {
    const res: any = await api.getSettlePayeeList(id)
    const data = res.data || {}
    detailState.intermediateList = data.list || []
  }

  /**
   * 端口
   * @param {string} id
   */
  const getPortList = async (id: string) => {
    const res: any = await api.getSettlePortList(id)
    const data = res.data || {}
    detailState.intermediateList = data.list || []
  }
  /**
   * 底薪差值
   * @param {string} id
   */
  const getDifferenceList = async (id: string) => {
    const res: any = await api.getSettleDifferenceList(id)
    const data = res.data || {}
    detailState.intermediateList = data.list || []
  }

  const init = (type, listId) => {
    switch (type) {
      // 中介类
      case 'intermediate':
      // 金融类
      case 'financial':
      // 限时闪卖类
      case 'flash':
        getIntermediateList(listId)
        break
      // 封盘费用返还
      case 'return':
        getReturnList(listId)
        break
      // 罚款
      case 'penalty':
        getPenaltyList(listId)
        break
      // 奖励
      case 'incentive':
        getIncentiveList(listId)
        break
      // 借款
      case 'borrow':
        getBorrowList(listId)
        break
      // 收款
      case 'payee':
        getPayeeList(listId)
        break
      // 端口
      case 'port':
        getPortList(listId)
        break
      // 底薪差值
      case 'difference':
        getDifferenceList(listId)
        break
    }
  }

  return {
    init,
    detailState,
    closeDetailDialog,
  }
}

export default useDetailDialog
