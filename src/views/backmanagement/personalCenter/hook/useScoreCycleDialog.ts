/*
 * @Description: 经纪人积分明细
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-04-20 14:10:31
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-20 14:53:00
 */
import { ElMessage } from 'element-plus'
import type * as ScoreCycleType from '@/views/backmanagement/personalCenter/types'
import * as api from '@/api/backmanagement'
import useEnum from '@/hook/useEnum'

const { initEnum, initBankEnum, enumMap } = useEnum()
const useScoreCycleDialog = () => {
  const defaultSearchParams = () => {
    return {
      current: 1,
      size: 10,
      AAAAA: null,
      BBBBB: null,
      CCCCC: null,
    } as ScoreCycleType.ScoreCycleSearch
  }

  const listState = reactive({
    maxHeight: 0,
    total: 0,
    tableData: [],
    search: defaultSearchParams(),
  })

  /**
   * 设置表格高度
   * @param {(number | Ref<number>)} height
   */
  function setMaxHeight(height: number | Ref<number>) {
    listState.maxHeight = unref(height)
  }

  /**
   * 分页：切页
   * @param {number} current
   */
  function handleCurrentChange(current: number) {
    listState.search.current = current
    getList()
  }

  /**
   * 分页：切每页条数
   * @param {number} size
   */
  function handleSizeChange(size: number) {
    listState.search.size = size
    getList()
  }

  // 初始化下拉配置项
  async function initEnums() {
    await initEnum()
  }

  /**
   * 关闭弹窗
   * @param {*} emits
   */
  function closeDialog(emits) {
    emits('close')
  }

  /**
   * 个人中心-经纪人积分明细-列表
   */
  const getList = async () => {
    const res: any = await api.getScoreCycleList(listState.search)
    listState.total = res.total || 0
    listState.tableData = res.data || []
  }

  /**
   * 初始化
   */
  const init = () => {
    initEnums()
    getList()
  }

  return {
    init,
    enumMap,
    listState,
    getList,
    closeDialog,
    setMaxHeight,
    handleCurrentChange,
    handleSizeChange,
  }
}

export default useScoreCycleDialog
