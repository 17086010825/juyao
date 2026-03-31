/*
 * @Description: 带看记录 hook
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-28 18:03:39
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2022-11-29 08:00:11
 */
import type { TabsPaneContext } from 'element-plus'
import type * as CustomerType from '@/views/customer/source/management/types'
import { ElMessage, ElMessageBox } from 'element-plus'
import useEnum from '@/hook/useEnum'
import * as api from '@/api/customer'

const { initEnum, enumMap } = useEnum()

const useTakeRecord = () => {
  const takeRecordState = reactive({
    activeTab: 'TabSecond',
  })

  // 初始化下拉配置项
  async function initEnums() {
    await initEnum()
  }

  function handleTabClick(tab: TabsPaneContext) {
    takeRecordState.activeTab = `${tab.paneName}`
  }

  return {
    enumMap,
    initEnums,
    takeRecordState,
    handleTabClick,
  }
}

export default useTakeRecord
