/*
 * @Description: 罚款记录
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-03-31 15:19:08
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-12 20:55:51
 */
import type { Ref } from 'vue'
import type * as PenaltyHistoryType from '@/views/personnel/penalty/penaltyHistory/types'
import { ElMessage, ElMessageBox } from 'element-plus'
import useEnum from '@/hook/useEnum'
import * as api from '@/api/personnel'

const { initEnum, enumMap } = useEnum()
const usePenaltyHistory = () => {
  const defaultSearchParams = () => {
    return {
      current: 1,
      size: 10,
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
      makeDateList: [],
    }
  }

  const penaltyState = reactive({
    maxHeight: 0,
    total: 0,
    search: defaultSearchParams() as PenaltyHistoryType.ListSearch,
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
    penaltyState.maxHeight = unref(height)
  }

  /**
   * 分页：切页
   * @param {number} current
   */
  function handleCurrentChange(current: number) {
    penaltyState.search.current = current
    getList()
  }

  /**
   * 分页：切每页条数
   * @param {number} size
   */
  function handleSizeChange(size: number) {
    penaltyState.search.size = size
    getList()
  }

  /**
   * 搜索
   */
  function handleSearch() {
    penaltyState.search.current = 1
    getList()
  }

  /**
   * 重置查询条件
   */
  function handleReset() {
    penaltyState.search = defaultSearchParams()
  }

  /**
   * 批量付款确认框
   */
  function handleBatchPayment(openDialog) {
    if (penaltyState.checkedList.length === 0) {
      return ElMessage.error('请先勾选要交款的记录，在进行付款操作!')
    }
    openDialog('PenaltyPaymentDialog')
  }

  /**
   * 勾选表格数据
   * @param {Array<PenaltyHistoryType.TableRow>} selection
   * @param {PenaltyHistoryType.TableRow} row
   */
  function handleSelect(
    selection: Array<PenaltyHistoryType.TableRow>,
    row: PenaltyHistoryType.TableRow,
  ) {
    // 当前勾选row若存在于rows中,则新增勾选，反之取消勾选
    if (selection.map((v) => v.id).includes(row.id)) {
      penaltyState.checkedList.push(row)
    } else {
      const removeIndex = penaltyState.checkedList.findIndex(
        (v) => v.id === row.id,
      )
      penaltyState.checkedList.splice(removeIndex, 1)
    }
  }

  /**
   * 全部勾选
   * @param {Array<PenaltyHistoryType.TableRow>} selection
   */
  function handleSelectAll(selection: Array<PenaltyHistoryType.TableRow>) {
    penaltyState.checkedList = selection || []
  }

  /**
   * 撤回
   */
  function handleRecall(row: PenaltyHistoryType.TableRow) {
    ElMessageBox.confirm('确认撤回本条记录吗?', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    })
      .then(async () => {
        await api.recallPenalty(row.id, row.version)
        ElMessage.success('操作成功!')
        getList()
      })
      .catch(() => ({}))
  }

  /**
   * 删除
   */
  function handleDelete(row: PenaltyHistoryType.TableRow) {
    ElMessageBox.confirm('确认删除本条记录吗?', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    })
      .then(async () => {
        await api.deletePenalty(row.id, row.version)
        ElMessage.success('操作成功!')
        getList()
      })
      .catch(() => ({}))
  }

  /**
   * 导入excel
   * @param {*} file
   */
  const uploadExcelData = async (file) => {
    const uploadFile = file.target.files[0]
    if (uploadFile) {
      const formData = new FormData()
      formData.append('file', uploadFile)
      await api.uploadPenaltyExcel(formData)
      ElMessage.success('操作成功!')
      getList()
    }
  }

  /**
   * 获取业绩周期列表
   */
  const getList = async () => {
    const res: any = await api.getPenaltyList(penaltyState.search)
    penaltyState.total = res.total || 0
    penaltyState.tableData = res.data || []
  }

  const init = () => {
    initEnums()
    getList()
  }

  return {
    init,
    enumMap,
    handleDelete,
    penaltyState,
    handleRecall,
    setMaxHeight,
    handleCurrentChange,
    handleSizeChange,
    handleSearch,
    handleReset,
    refresh: getList,
    uploadExcelData,
    handleSelect,
    handleSelectAll,
    handleBatchPayment,
  }
}

export default usePenaltyHistory
