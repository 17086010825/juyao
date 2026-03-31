/*
 * @Description:罚款审核 Tab已通过
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-04-03 14:52:24
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-13 10:21:41
 */
import type { Ref } from 'vue'
import type * as VerifyType from '@/views/personnel/penalty/penaltyVerify/types'
import { ElMessage, ElMessageBox } from 'element-plus'
import useEnum from '@/hook/useEnum'
import * as api from '@/api/personnel'

const { initEnum, enumMap } = useEnum()
const useTabPass = () => {
  const defaultSearchParams = () => {
    return {
      current: 1,
      size: 10,
      sort: null,
      // 1:待审核 2:已通过 3:已驳回 4:已撤回
      checkState: 2,
      // 罚款编号
      fineCode: null,
      // 被罚款人
      userId: null,
      userIdList: [],
      // 被罚款人部门
      deptId: null,
      deptIdList: [],
      // 交款状态
      paymentType: null,
      // 交款方式
      paymentWay: null,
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
      checkDateList: [],
    }
  }

  const tabState = reactive({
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
   * 获取罚款你审核列表
   */
  const getList = async () => {
    const res: any = await api.getPenaltyVerifyList(tabState.search)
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

export default useTabPass
