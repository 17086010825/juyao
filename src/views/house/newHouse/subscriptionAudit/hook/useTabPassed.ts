/*
 * @Description: 认购-已审核-Tab hook
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-01-09 10:22:29
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2023-01-09 10:32:56
 */
import type { Ref } from 'vue'
import type * as NewHouseType from '@/views/house/newHouse/subscriptionAudit/types'
import { ElMessage } from 'element-plus'
import * as api from '@/api/house/newHouse/subscriptionVerify/index'
import useEnum from '@/hook/useEnum'

const { initEnum, enumMap } = useEnum()

const useTabPassed = () => {
  const defaultSearchParams = () => {
    return {
      current: 1,
      size: 10,
      // 审核状态 2：待审核 3：已审核 5：已驳回
      status: 3,
      // 报备楼盘
      houseName: null,
      // 看房人
      watcherInfo: null,
      // 经纪人
      brokerId: [],
      brokerIds: [],
      // 认购时间
      workTime: [],
      // 审核时间
      checkTime: [],
    }
  }

  const tabPassedState = reactive({
    maxHeight: 0,
    total: 0,
    tableData: [],
    search: defaultSearchParams() as NewHouseType.TabPassedSearch,
  })

  /**
   * 设置表格高度
   * @param {(number | Ref<number>)} height
   */
  function setMaxHeight(height: number | Ref<number>) {
    tabPassedState.maxHeight = unref(height)
  }

  // 初始化下拉配置项
  async function initEnums() {
    await initEnum()
  }

  /**
   * 分页：切页
   * @param {number} current
   */
  function handleCurrentChange(current: number) {
    tabPassedState.search.current = current
    getList()
  }

  /**
   * 分页：切每页条数
   * @param {number} size
   */
  function handleSizeChange(size: number) {
    tabPassedState.search.size = size
    getList()
  }

  /**
   * 搜索
   */
  function handleSearch() {
    tabPassedState.search.current = 1
    getList()
  }

  /**
   * 重置查询条件
   */
  function handleReset() {
    tabPassedState.search = defaultSearchParams()
  }

  /**
   * 列表REQ
   */
  const getList = async () => {
    console.log('params::::>>>', tabPassedState.search)
    const res: any = await api.getNewHouseSubscription(tabPassedState.search)
    tabPassedState.tableData = res?.data || []
    tabPassedState.total = res?.total || 0
  }

  return {
    enumMap,
    tabPassedState,
    initEnums,
    setMaxHeight,
    getList,
    handleCurrentChange,
    handleSizeChange,
    handleSearch,
    handleReset,
  }
}

export default useTabPassed
