/*
 * @Description: 无效客源审核tab
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-12-05 14:12:05
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2022-12-05 16:59:04
 */
import type { TabsPaneContext } from 'element-plus'
import type * as CustomerType from '@/views/customer/verify/types'
import { ElMessage, ElMessageBox } from 'element-plus'
import useEnum from '@/hook/useEnum'
import * as api from '@/api/customer'

const { initEnum, enumMap } = useEnum()

const useTabContent = () => {
  const activeTab = ref('TabWait')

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
