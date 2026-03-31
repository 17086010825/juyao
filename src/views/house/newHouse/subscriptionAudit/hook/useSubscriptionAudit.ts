/*
 * @Description: 认购审核 hook
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-01-09 08:46:18
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2023-01-09 08:46:19
 */
import type { Ref } from 'vue'
import type { TabsPaneContext } from 'element-plus'
import type * as NewHouseType from '@/views/house/newHouse/reportAudit/types'
import { ElMessage } from 'element-plus'
import * as api from '@/api/house/newHouse/reportVerify/index'

const useSubscriptionAudit = () => {
  const activeTab = ref('TabAll')

  function handleTabClick(tab: TabsPaneContext) {
    activeTab.value = `${tab.paneName}`
  }

  return {
    activeTab,
    handleTabClick,
  }
}

export default useSubscriptionAudit
