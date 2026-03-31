/*
 * @Description: 二手房源-转移房源：选择接收人 hook
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-02-06 19:18:52
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-02-06 19:24:58
 */
import type * as SecondHouseType from '@/views/house/second/list/types'
import { ElMessage } from 'element-plus'
import * as api from '@/api/house/second/list'

const useSelectTransferPeopleDialog = () => {
  /**
   * 关闭dialog
   * @param {(number | Ref<number>)} height
   */
  function closeSelectTransferPeopleDialog(emits) {
    emits('close')
  }

  /**
   * 保存 房源转移
   * @param {SecondHouseType.TransferPeopleForm} form
   */
  const requestSaveTransfer = async (form: SecondHouseType.TransferPeopleForm, emits) => {
    console.log('params::::>>>', form)
    await api.saveTransferPeople(form)
    ElMessage.success('操作成功!')
    emits('submit')
  }

  return {
    requestSaveTransfer,
    closeSelectTransferPeopleDialog,
  }
}

export default useSelectTransferPeopleDialog
