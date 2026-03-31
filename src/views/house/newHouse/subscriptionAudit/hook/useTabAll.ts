/*
 * @Description: 全部tab hook
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-01-09 08:53:30
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2023-01-09 09:05:17
 */
import type { Ref } from 'vue'
import type * as NewHouseType from '@/views/house/newHouse/subscriptionAudit/types'
import { ElMessage } from 'element-plus'
import * as api from '@/api/house/newHouse/subscriptionVerify/index'
import useEnum from '@/hook/useEnum'

const { initEnum, enumMap } = useEnum()

const useTabAll = () => {
  const defaultSearchParams = () => {
    return {
      current: 1,
      size: 10,
      // 审核状态 2：待审核 3：已审核 5：已驳回
      status: null,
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

  const tabAllState = reactive({
    maxHeight: 0,
    total: 0,
    tableData: [],
    search: defaultSearchParams() as NewHouseType.TabAllSearch,
  })

  /**
   * 设置表格高度
   * @param {(number | Ref<number>)} height
   */
  function setMaxHeight(height: number | Ref<number>) {
    tabAllState.maxHeight = unref(height)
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
    tabAllState.search.current = current
    getList()
  }

  /**
   * 分页：切每页条数
   * @param {number} size
   */
  function handleSizeChange(size: number) {
    tabAllState.search.size = size
    getList()
  }

  /**
   * 搜索
   */
  function handleSearch() {
    tabAllState.search.current = 1
    getList()
  }

  /**
   * 重置查询条件
   */
  function handleReset() {
    tabAllState.search = defaultSearchParams()
  }

  /**
   * 列表REQ
   */
  const getList = async () => {
    console.log('params::::>>>', tabAllState.search)
    const res: any = await api.getNewHouseSubscription(tabAllState.search)
    tabAllState.tableData = res?.data || []
    tabAllState.total = res?.total || 0
  }

  return {
    enumMap,
    tabAllState,
    initEnums,
    setMaxHeight,
    getList,
    handleCurrentChange,
    handleSizeChange,
    handleSearch,
    handleReset,
  }
}

export default useTabAll
