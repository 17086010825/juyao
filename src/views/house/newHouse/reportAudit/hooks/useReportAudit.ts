/*
 * @Description: 报备审核
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-01-02 14:57:01
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2023-01-02 15:00:19
 */
import type { Ref } from 'vue'
import type { TabsPaneContext } from 'element-plus'
import type * as NewHouseType from '@/views/house/newHouse/reportAudit/types'
import { ElMessage } from 'element-plus'
import * as api from '@/api/house/newHouse/reportVerify/index'

const useReportAudit = () => {
  const activeTab = ref('TabAll')

  function handleTabClick(tab: TabsPaneContext) {
    activeTab.value = `${tab.paneName}`
  }

  return {
    activeTab,
    handleTabClick,
  }
}

export default useReportAudit
