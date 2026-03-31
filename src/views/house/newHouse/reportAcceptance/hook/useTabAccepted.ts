/*
 * @Description: 已受理列表
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-01-02 13:04:17
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2023-01-02 15:05:41
 */
import type { Ref } from 'vue'
import type * as NewHouseType from '@/views/house/newHouse/reportAcceptance/types'
import { ElMessage } from 'element-plus'
import * as api from '@/api/house/newHouse/reportVerify/index'
import useEnum from '@/hook/useEnum'

const { initEnum, enumMap } = useEnum()

const useTabAccepted = () => {
  const defaultSearchParams = () => {
    return {
      current: 1,
      size: 10,
      // 审核状态 1：待受理 2：已受理 3：已拒绝
      status: 2,
      // 报备楼盘
      houseName: null,
      // 看房人
      watcherInfo: null,
      // 报备经纪人
      brokerId: [],
      brokerIds: [],
      // 报备部门
      deptId: [],
      deptIds: [],
      // 报备时间
      workTime: [],
      // 受理时间
      checkTime: [],
    }
  }

  const tabAcceptedState = reactive({
    maxHeight: 0,
    total: 0,
    tableData: [],
    search: defaultSearchParams() as NewHouseType.TabAcceptedSearch,
  })

  /**
   * 设置表格高度
   * @param {(number | Ref<number>)} height
   */
  function setMaxHeight(height: number | Ref<number>) {
    tabAcceptedState.maxHeight = unref(height)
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
    tabAcceptedState.search.current = current
    getList()
  }

  /**
   * 分页：切每页条数
   * @param {number} size
   */
  function handleSizeChange(size: number) {
    tabAcceptedState.search.size = size
    getList()
  }

  /**
   * 搜索
   */
  function handleSearch() {
    tabAcceptedState.search.current = 1
    getList()
  }

  /**
   * 重置查询条件
   */
  function handleReset() {
    tabAcceptedState.search = defaultSearchParams()
  }

  /**
   * 列表REQ
   */
  const getList = async () => {
    console.log('params::::>>>', tabAcceptedState.search)
    const res: any = await api.getNewHouseReportAccept(tabAcceptedState.search)
    tabAcceptedState.tableData = res?.data || []
    tabAcceptedState.total = res?.total || 0
  }

  return {
    enumMap,
    tabAcceptedState,
    initEnums,
    setMaxHeight,
    getList,
    handleCurrentChange,
    handleSizeChange,
    handleSearch,
    handleReset,
  }
}

export default useTabAccepted
