/*
 * @Description:通知列表
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-04-16 19:03:54
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-24 10:09:01
 */
import type { Ref } from 'vue'
import type * as NotifyType from '@/views/backmanagement/notify/types'
import { ElMessage, ElMessageBox } from 'element-plus'
import * as api from '@/api/notify'
import useNotifyJump from '@/hook/useNotifyJump'
import { useNotifyStoreHook } from '@/store/modules/notify'

const useList = () => {
  const defaultSearchParams = () => {
    return {
      current: 1,
      size: 10,
      messageContent: null,
      queryData: [],
    } as NotifyType.ListSearch
  }

  const listState = reactive({
    maxHeight: 0,
    total: 0,
    search: defaultSearchParams(),
    tableData: [],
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

  /**
   * 搜索
   */
  function handleSearch() {
    listState.search.current = 1
    getList()
  }

  /**
   * 重置查询条件
   */
  function handleReset() {
    listState.search = defaultSearchParams()
  }

  /**
   * 获取pc设备审核列表
   */
  const getList = async () => {
    const res: any = await api.notifyList(listState.search)
    listState.total = res.total || 0
    listState.tableData = res.data || []
  }

  /**
   * 设置已读
   * @param {string} id
   */
  const setNotifyRead = async (id: string) => {
    await api.setNotifyRead(id)
  }

  /**
   * 获取消息未读数量
   */
  const getNotifyUnreadCount = async () => {
    const res: any = await api.getNotifyUnreadCount()
    useNotifyStoreHook().changeNotifyNum(res.data || 0)
  }

  /**
   * 全部设置已读
   */
  const handleNoticeRead = async () => {
    await api.setNotifyReadAll()
    useNotifyStoreHook().changeNotifyNum(0)
    ElMessage.success('操作成功!')
    getList()
  }

  /**
   * 查看详情
   * @param {*} row
   */
  const handleLink = async (row) => {
    // 1.设置已读
    await setNotifyRead(row.id)
    // 2.获取未读消息数量
    await getNotifyUnreadCount()
    // 3.跳转到消息对应详情
    useNotifyJump().jump({
      // 业务与id
      businessId: row.businessId,
      // 消息类型
      type: row.type,
      // 消息分类
      businessType: row.businessType,
      // 消息内容
      messageContent: row.messageContent,
    })
  }

  const init = () => {
    getList()
  }

  return {
    init,
    listState,
    setMaxHeight,
    handleCurrentChange,
    handleSizeChange,
    handleSearch,
    handleReset,
    refresh: getList,
    handleNoticeRead,
    handleLink,
  }
}

export default useList
