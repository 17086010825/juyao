/*
 * @Description: 查看跟进记录 dialog-hook
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-27 13:53:47
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2022-12-19 10:49:32
 */
import type { Ref } from 'vue'
import type * as CustomerType from '@/views/customer/source/follow/types'
import useEnum from '@/hook/useEnum'
import * as api from '@/api/customer'

const { initEnum, enumMap } = useEnum()
const useFollowRecordDialog = () => {
  const defaultSearchParams = () => {
    return {
      current: 1,
      size: 10,
      // 需求id
      demandId: '',
      // 客源id
      guestId: '',
      // 客户名称
      guestName: null,
      // 客户电话
      guestTel: null,
      // 跟进方式
      followType: null,
      // 跟进人
      followBroker: [],
      followBrokers: [],
      // 跟进时间
      followTime: [],
    }
  }
  const followRecordState = reactive({
    total: 0,
    maxHeight: 0,
    tableData: [],
    search: defaultSearchParams() as CustomerType.FollowRecordSearch,
  })
  /**
   * 关闭 跟进记录弹窗
   */
  function closeFollowRecordDialog(emits) {
    emits('close')
  }

  /**
   * 设置表格高度
   * @param {(number | Ref<number>)} height
   */
  function setMaxHeight(height: number | Ref<number>) {
    followRecordState.maxHeight = unref(height)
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
    followRecordState.search.current = current
    getList()
  }

  /**
   * 分页：切每页条数
   * @param {number} size
   */
  function handleSizeChange(size: number) {
    followRecordState.search.size = size
    getList()
  }

  /**
   * 搜索
   */
  function handleSearch() {
    followRecordState.search.current = 1
    getList()
  }

  /**
   * 重置查询条件
   */
  function handleReset() {
    followRecordState.search = defaultSearchParams()
  }

  /**
   * 列表REQ
   */
  const getList = async () => {
    const res: any = await api.getFollowRecordList(followRecordState.search)
    followRecordState.tableData = res?.data || []
    followRecordState.total = res?.total || 0
  }

  return {
    enumMap,
    getList,
    initEnums,
    setMaxHeight,
    followRecordState,
    handleCurrentChange,
    handleSizeChange,
    handleSearch,
    handleReset,
    closeFollowRecordDialog,
  }
}

export default useFollowRecordDialog
