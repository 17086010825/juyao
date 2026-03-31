/*
 * @Description: 到访审核-待审核 hook
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-01-04 15:19:00
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2023-01-04 15:22:10
 */
import type { Ref } from 'vue'
import type { TabsPaneContext } from 'element-plus'
import type * as NewHouseType from '@/views/house/newHouse/visitAudit/types'
import { ElMessage } from 'element-plus'
import * as api from '@/api/house/newHouse/visitAudit/index'
import useEnum from '@/hook/useEnum'

const { initEnum, enumMap } = useEnum()
const useTabPending = () => {
  const defaultSearchParams = () => {
    return {
      current: 1,
      size: 10,
      // 审核状态 2：待审核 3：已审核 5：已驳回
      status: 2,
      // 报备楼盘
      houseName: null,
      // 看房人
      watcherInfo: null,
      // 看房经纪人
      brokerId: [],
      brokerIds: [],
      // 看房部门
      deptId: [],
      deptIds: [],
      // 到访时间
      workTime: [],
    }
  }

  const tabPendingState = reactive({
    maxHeight: 0,
    total: 0,
    tableData: [],
    search: defaultSearchParams() as NewHouseType.TabPendingSearch,
  })

  /**
   * 设置表格高度
   * @param {(number | Ref<number>)} height
   */
  function setMaxHeight(height: number | Ref<number>) {
    tabPendingState.maxHeight = unref(height)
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
    tabPendingState.search.current = current
    getList()
  }

  /**
   * 分页：切每页条数
   * @param {number} size
   */
  function handleSizeChange(size: number) {
    tabPendingState.search.size = size
    getList()
  }

  /**
   * 搜索
   */
  function handleSearch() {
    tabPendingState.search.current = 1
    getList()
  }

  /**
   * 重置查询条件
   */
  function handleReset() {
    tabPendingState.search = defaultSearchParams()
  }

  /**
   * 列表REQ
   */
  const getList = async () => {
    console.log('params::::>>>', tabPendingState.search)
    const res: any = await api.getNewHouseVisitAudit(tabPendingState.search)
    tabPendingState.tableData = res?.data || []
    tabPendingState.total = res?.total || 0
  }

  return {
    enumMap,
    tabPendingState,
    initEnums,
    setMaxHeight,
    getList,
    handleCurrentChange,
    handleSizeChange,
    handleSearch,
    handleReset,
  }
}

export default useTabPending
