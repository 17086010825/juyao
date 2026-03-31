/*
 * @Description: 奖励管理 TabPassed
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-03-30 19:03:58
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-12 18:02:23
 */
import type { Ref } from 'vue'
import type * as VerifyType from '@/views/personnel/incentive/verify/types'
import useEnum from '@/hook/useEnum'
import * as api from '@/api/personnel'

const { initEnum, enumMap } = useEnum()
const useTabPassed = () => {
  const defaultSearchParams = () => {
    return {
      current: 1,
      size: 10,
      // 审核状态 1:待审核 2:已通过 3:已驳回 4:已撤回
      checkState: 2,
      // 奖励编号
      awardCode: null,
      // 被奖励人
      userId: null,
      userIdList: [],
      // 被奖励人部门
      deptId: null,
      deptIdList: [],
      // 录入方式
      makeWay: null,
      // 录入人
      makeUserId: null,
      makeUserIdList: [],
      // 录入日期
      makeDateList: null,
      // 审核人
      checkUserId: null,
      checkUserIdList: [],
      // 审核时间
      checkDateList: null,
    }
  }

  const tabState = reactive({
    maxHeight: 0,
    total: 0,
    search: defaultSearchParams() as VerifyType.ListSearch,
    tableData: [],
  })

  // 初始化下拉配置项
  async function initEnums() {
    await initEnum()
  }

  /**
   * 设置表格高度
   * @param {(number | Ref<number>)} height
   */
  function setMaxHeight(height: number | Ref<number>) {
    tabState.maxHeight = unref(height)
  }

  /**
   * 分页：切页
   * @param {number} current
   */
  function handleCurrentChange(current: number) {
    tabState.search.current = current
    getList()
  }

  /**
   * 分页：切每页条数
   * @param {number} size
   */
  function handleSizeChange(size: number) {
    tabState.search.size = size
    getList()
  }

  /**
   * 搜索
   */
  function handleSearch() {
    tabState.search.current = 1
    getList()
  }

  /**
   * 重置查询条件
   */
  function handleReset() {
    tabState.search = defaultSearchParams()
  }

  /**
   * 获取奖励审核列表
   */
  const getList = async () => {
    const res: any = await api.getIncentiveVerifyList(tabState.search)
    tabState.total = res.total || 0
    tabState.tableData = res.data || []
  }

  const init = () => {
    initEnums()
    getList()
  }

  return {
    init,
    enumMap,
    tabState,
    setMaxHeight,
    handleCurrentChange,
    handleSizeChange,
    handleSearch,
    handleReset,
    refresh: getList,
  }
}

export default useTabPassed
