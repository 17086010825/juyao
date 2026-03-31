/*
 * @Description: 查看报备规则
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-12-22 15:18:34
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2022-12-29 09:25:53
 */
import { ElMessage, ElMessageBox } from 'element-plus'
import * as api from '@/api/customer'

const useReportRuleDialog = () => {
  const ruleData = ref(null)

  /**
   * 新房报备-查看规则
   * @param {string} houseId
   */
  const getNewHouseRule = async (houseId: string) => {
    const res: any = await api.getNewHouseReportRule(houseId)
    ruleData.value = res.data || {}
  }

  /**
   * 新房业务记录-查看规则REQ
   * @param {string} recordId
   */
  const getNewHouseRecordRule = async (recordId: string) => {
    const res: any = await api.getNewHouseRecordRule(recordId)
    ruleData.value = res.data || {}
  }

  const closeReportRuleDialog = (emits) => {
    emits('close')
  }

  return {
    getNewHouseRecordRule,
    ruleData,
    getNewHouseRule,
    closeReportRuleDialog,
  }
}

export default useReportRuleDialog
