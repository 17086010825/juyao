/*
 * @Description:交款记录
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-04-03 16:10:56
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-13 11:27:37
 */
import type { Ref } from 'vue'
import type * as PaymentHistory from '@/views/personnel/penalty/paymentHistory/types'
import { ElMessage, ElMessageBox } from 'element-plus'
import useEnum from '@/hook/useEnum'
import * as api from '@/api/personnel'

const { initEnum, enumMap } = useEnum()
const usePaymentHistory = () => {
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
      paymentType: null,
      // 录入人
      makeUserId: null,
      makeUserIdList: [],
      // 录入日期
      makeDateList: [],
    }
  }

  const paymentState = reactive({
    maxHeight: 0,
    total: 0,
    search: defaultSearchParams() as PaymentHistory.ListSearch,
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
    paymentState.maxHeight = unref(height)
  }

  /**
   * 分页：切页
   * @param {number} current
   */
  function handleCurrentChange(current: number) {
    paymentState.search.current = current
    getList()
  }

  /**
   * 分页：切每页条数
   * @param {number} size
   */
  function handleSizeChange(size: number) {
    paymentState.search.size = size
    getList()
  }

  /**
   * 搜索
   */
  function handleSearch() {
    paymentState.search.current = 1
    getList()
  }

  /**
   * 重置查询条件
   */
  function handleReset() {
    paymentState.search = defaultSearchParams()
  }

  /**
   * 撤回确认框
   */
  function handleRecall(row: PaymentHistory.TableRow) {
    ElMessageBox.confirm('确认撤回本条记录吗?', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    })
      .then(async () => {
        await api.recallPaymentRecord(row.id, row.version)
        ElMessage.success('操作成功!')
        getList()
      })
      .catch(() => ({}))
  }

  /**
   * 删除确认框
   *
   */
  function handleDelete(row: PaymentHistory.TableRow) {
    ElMessageBox.confirm('确认删除本条记录吗?', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    })
      .then(async () => {
        await api.deletePaymentRecord(row.id, row.version)
        ElMessage.success('操作成功!')
        getList()
      })
      .catch(() => ({}))
  }

  /**
   * 获取列表
   */
  const getList = async () => {
    const res: any = await api.getPenaltyPaymentList(paymentState.search)
    paymentState.total = res.total || 0
    paymentState.tableData = res.data || []
  }

  const init = () => {
    initEnums()
    getList()
  }

  return {
    init,
    enumMap,
    handleDelete,
    paymentState,
    handleRecall,
    setMaxHeight,
    handleCurrentChange,
    handleSizeChange,
    handleSearch,
    handleReset,
    refresh: getList,
  }
}

export default usePaymentHistory
