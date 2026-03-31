/*
 * @Description: 受理选择渠道
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-01-02 10:15:35
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-01-12 13:47:53
 */
import type * as NewHouseType from '@/views/house/newHouse/reportAcceptance/types'
import { ElMessage } from 'element-plus'
import * as api from '@/api/house/newHouse/reportVerify/index'

const useSelectChannelModal = () => {
  // 渠道列表
  const channelList = ref([])

  /**
   * 关闭选择渠道窗口
   */
  function closeSelectChannelModal(emit) {
    emit('close')
  }

  /**
   * 获取受理详情REQ
   */
  const getChannelList = async (id: string) => {
    const res: any = await api.reportAcceptChannelList(id)
    channelList.value = res.data || []
  }

  /**
   * 报备受理
   * @param {NewHouseType.AcceptForm} form
   */
  const requestSaveAccept = async (form: NewHouseType.AcceptForm, emits) => {
    await api.acceptNewHouseReport(form)
    ElMessage.success('操作成功!')
    emits('submit')
  }

  return {
    channelList,
    getChannelList,
    requestSaveAccept,
    closeSelectChannelModal,
  }
}

export default useSelectChannelModal
