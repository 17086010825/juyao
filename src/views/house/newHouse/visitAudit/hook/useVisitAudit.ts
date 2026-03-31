/*
 * @Description: 到访审核
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-01-04 13:16:58
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2023-01-04 13:21:51
 */
import type { Ref } from 'vue'
import type { TabsPaneContext } from 'element-plus'
import type * as NewHouseType from '@/views/house/newHouse/visitAudit/types'
import { ElMessage } from 'element-plus'
import * as api from '@/api/house/newHouse/reportVerify/index'

const useVisitAudit = () => {
  const activeTab = ref('TabAll')

  function handleTabClick(tab: TabsPaneContext) {
    activeTab.value = `${tab.paneName}`
  }

  return {
    activeTab,
    handleTabClick,
  }
}

export default useVisitAudit
