/*
 * @Description: 合作客列表
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-12-04 11:27:58
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2022-12-04 13:02:08
 */
import type { TabsPaneContext } from 'element-plus'
import type * as CustomerType from '@/views/customer/cooperate/types'
import { ElMessage, ElMessageBox } from 'element-plus'
import useEnum from '@/hook/useEnum'
import * as api from '@/api/customer'

const { initEnum, enumMap } = useEnum()

const useTabContent = () => {
  const activeTab = ref('TabPool')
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
