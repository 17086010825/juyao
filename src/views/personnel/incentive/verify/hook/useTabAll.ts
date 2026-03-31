/*
 * @Description: 奖励管理 Tab全部
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-03-30 16:45:00
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-12 16:21:22
 */
import type { Ref } from 'vue'
import type * as VerifyType from '@/views/personnel/incentive/verify/types'
import { ElMessage, ElMessageBox } from 'element-plus'
import useEnum from '@/hook/useEnum'
import * as api from '@/api/personnel'

const { initEnum, enumMap } = useEnum()
const useTabAll = () => {
  const defaultSearchParams = () => {
    return {
      current: 1,
      size: 10,
      // 审核状态 1:待审核 2:已通过 3:已驳回 4:已撤回
      checkState: null,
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

  const tabAllState = reactive({
    maxHeight: 0,
    total: 0,
    search: defaultSearchParams() as VerifyType.ListSearch,
    tableData: [],
    checkedList: [],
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
    tabAllState.maxHeight = unref(height)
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
   * 审核通过确认框
   * @param {*} row
   */
  function handlePass(row) {
    ElMessageBox.confirm('确认审核通过吗?', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    })
      .then(() => {
        requestVerifyIncentive(row)
      })
      .catch(() => ({}))
  }

  /**
   * 单个奖励审核通过
   * @param {*} row
   */
  const requestVerifyIncentive = async (row) => {
    await api.verifyIncentive(row)
    ElMessage.success('操作成功!')
    getList()
  }

  /**
   * 获取奖励审核列表
   */
  const getList = async () => {
    const res: any = await api.getIncentiveVerifyList(tabAllState.search)
    tabAllState.total = res.total || 0
    tabAllState.tableData = res.data || []
  }

  const init = () => {
    initEnums()
    getList()
  }

  return {
    init,
    enumMap,
    tabAllState,
    setMaxHeight,
    handleCurrentChange,
    handleSizeChange,
    handleSearch,
    handleReset,
    refresh: getList,
    handlePass,
  }
}

export default useTabAll
