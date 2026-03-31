/*
 * @Description: 选择佣金规则
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-01-05 10:45:23
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2023-01-05 11:05:14
 */
import { ElMessage, ElMessageBox } from 'element-plus'
import type * as CustomerType from '@/views/customer/source/newHouse/types'
import * as api from '@/api/customer'
import useEnum from '@/hook/useEnum'

const { initEnum, enumMap } = useEnum()
const useCommissionRuleDialog = () => {
  const commissionRuleDialog = reactive({
    // 1： 去全部 2:未过期 3：已过期
    searchType: 1,
    maxHeight: 0,
    total: 0,
    tableData: [],
  })

  function closeCommissionRuleDialog(emits) {
    emits('close')
  }

  /**
   * 获取门店佣金规则
   * @param {string} houseId
   * @param {number} overdue
   */
  const requestRuleList = async (houseId: string, overdue: number) => {
    const res: any = await api.getCommissionRuleByStore({ houseId, overdue })
    commissionRuleDialog.tableData = res.data || []
  }

  return {
    requestRuleList,
    commissionRuleDialog,
    closeCommissionRuleDialog,
  }
}

export default useCommissionRuleDialog
