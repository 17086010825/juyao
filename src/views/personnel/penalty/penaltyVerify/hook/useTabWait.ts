/*
 * @Description: 罚款审核 Tab待审核
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-04-03 14:16:48
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-13 09:37:05
 */
import type { Ref } from 'vue'
import type * as VerifyType from '@/views/personnel/penalty/penaltyVerify/types'
import { ElMessage, ElMessageBox } from 'element-plus'
import useEnum from '@/hook/useEnum'
import * as api from '@/api/personnel'

const { initEnum, enumMap } = useEnum()
const useTabWait = () => {
  const defaultSearchParams = () => {
    return {
      current: 1,
      size: 10,
      sort: null,
      // 1:待审核 2:已通过 3:已驳回 4:已撤回
      checkState: 1,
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
   * 勾选表格数据
   * @param {Array<VerifyType.TableRow>} selection
   * @param {VerifyType.TableRow} row
   */
  function handleSelect(
    selection: Array<VerifyType.TableRow>,
    row: VerifyType.TableRow,
  ) {
    // 当前勾选row若存在于rows中,则新增勾选，反之取消勾选
    if (selection.map((v) => v.id).includes(row.id)) {
      tabState.checkedList.push(row)
    } else {
      const removeIndex = tabState.checkedList.findIndex((v) => v.id === row.id)
      tabState.checkedList.splice(removeIndex, 1)
    }
  }

  /**
   * 全部勾选
   * @param {Array<VerifyType.TableRow>} selection
   */
  function handleSelectAll(selection: Array<VerifyType.TableRow>) {
    tabState.checkedList = selection || []
  }

  /**
   * 批量审核通过
   * @param {*} openDialog
   * @param {*} row
   * @return {*}
   */
  function handleBatchVerify() {
    if (tabState.checkedList?.length === 0) {
      return ElMessage.error('请先选择要勾选的罚款记录,在进行审核操作!')
    }

    ElMessageBox.confirm('确认批量审核通过吗?', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    })
      .then(async () => {
        const params = tabState.checkedList.map((v) => ({
          id: v.id,
          version: v.version,
        }))
        await api.batchVerifyPenalty({ list: params })
        ElMessage.success('操作成功!')
        getList()
      })
      .catch(() => ({}))
  }

  /**
   * 审核通过
   * @param {*} row
   */
  function handlePass(row: VerifyType.TableRow) {
    ElMessageBox.confirm('确认审核通过吗?', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    })
      .then(async () => {
        await api.verifyPenalty(row.id, row.version)
        ElMessage.success('操作成功!')
        getList()
      })
      .catch(() => ({}))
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
    handleBatchVerify,
    handleSelect,
    handleSelectAll,
    handlePass,
  }
}

export default useTabWait
