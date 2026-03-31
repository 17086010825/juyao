/*
 * @Description: 约看记录 hook
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-27 14:38:38
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2022-11-27 14:48:01
 */
import type { TabsPaneContext } from 'element-plus'
import type * as CustomerType from '@/views/customer/source/management/types'
import { ElMessage, ElMessageBox } from 'element-plus'
import useEnum from '@/hook/useEnum'
import * as api from '@/api/customer'

const { initEnum, enumMap } = useEnum()

const useBookedRecord = () => {
  const bookedRecordState = reactive({
    activeTab: 'TabSecond',
  })

  // 初始化下拉配置项
  async function initEnums() {
    await initEnum()
  }

  function handleTabClick(tab: TabsPaneContext) {
    bookedRecordState.activeTab = `${tab.paneName}`
  }

  return {
    enumMap,
    initEnums,
    bookedRecordState,
    handleTabClick,
  }
}

export default useBookedRecord
