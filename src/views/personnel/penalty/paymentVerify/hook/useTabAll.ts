/*
 * @Description: 交款审核 Tab全部
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-04-04 13:16:00
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-13 14:01:31
 */
import type { Ref } from 'vue'
import type * as VerifyType from '@/views/personnel/penalty/paymentVerify/types'
import { ElMessage, ElMessageBox } from 'element-plus'
import useEnum from '@/hook/useEnum'
import * as api from '@/api/personnel'

const { initEnum, enumMap } = useEnum()
const useTabAll = () => {
  const defaultSearchParams = () => {
    return {
      current: 1,
      size: 10,
      // 交款编号
      paymentCode: null,
      // 交款人
      userId: null,
      userIdList: [],
      // 交款人部门
      deptId: null,
      deptIdList: [],
      // 状态
      reconciliationState: null,
      // 交款方式
      paymentWay: null,
      // 对账人
      reconciliationUserId: null,
      reconciliationUserIdList: [],
      // 对账日期
      reconciliationDateList: [],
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
   * 获取交款审核列表
   */
  const getList = async () => {
    const res: any = await api.getPaymentVerifyList(tabState.search)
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

export default useTabAll
