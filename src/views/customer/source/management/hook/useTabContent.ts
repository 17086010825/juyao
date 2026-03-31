/*
 * @Description: 客源列表tab hook
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-12-06 08:15:50
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2022-12-09 10:41:37
 */
import type { TabsPaneContext } from 'element-plus'
import type * as CustomerType from '@/views/customer/cooperate/types'
import { ElMessage, ElMessageBox } from 'element-plus'
import useEnum from '@/hook/useEnum'
import * as api from '@/api/customer'

const { initEnum, enumMap } = useEnum()

const useTabContent = () => {
  const activeTab = ref('TabAll')
  function handleTabClick(tab: TabsPaneContext) {
    console.log('handleTabClick::::', tab.paneName)
    activeTab.value = `${tab.paneName}`
  }

  return {
    activeTab,
    handleTabClick,
  }
}

export default useTabContent
