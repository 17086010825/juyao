/*
 * @Description: 认购dialog hook
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-01-04 16:29:09
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2023-01-09 16:58:30
 */
import { ElMessage, ElMessageBox } from 'element-plus'
import type * as CustomerType from '@/views/customer/source/newHouse/types'
import * as api from '@/api/customer'
import useEnum from '@/hook/useEnum'

const { initEnum, enumMap } = useEnum()
const useSubscribeDialog = () => {
  const subscribeDialog = reactive({
    basicData: {} as any,
    // 报备人信息
    reportData: {} as any,
  })

  function closeSubscribeDialog(emits) {
    emits('close')
  }

  // 初始化下拉配置项
  async function initEnums() {
    await initEnum()
  }

  /**
   * 获取报备人信息
   * @param {string} id
   */
  const requestReportInfo = async (id: string) => {
    const res: any = await api.getNewHouseReportInfo(id)
    subscribeDialog.reportData = res.data || {}
  }

  /**
   * 获取认购信息REQ
   * @param {string} id
   */
  const requestSubscribeInfo = async (id: string) => {
    const res: any = await api.getSubscribeInfo(id)
    subscribeDialog.basicData = res.data || {}
  }

  /**
   * 认购REQ
   * @param {CustomerType.ConfirmVisitForm} form
   * @param {*} emits
   */
  const requestSaveSubscribe = async (form: CustomerType.SubscribeForm, emits) => {
    console.log('params:', form)
    await api.saveCustomerSubscribe(form)
    ElMessage.success('操作成功!')
    emits('submit')
  }

  /**
   * 编辑认购信息
   * @param {CustomerType.SubscribeForm} form
   * @param {*} emits
   */
  const requestUpdateSubscribe = async (form: CustomerType.SubscribeForm, emits) => {
    console.log('params:', form)
    await api.updateCustomerSubscribe(form.id, form)
    ElMessage.success('操作成功!')
    emits('submit')
  }

  return {
    initEnums,
    enumMap,
    subscribeDialog,
    requestReportInfo,
    requestSubscribeInfo,
    requestSaveSubscribe,
    requestUpdateSubscribe,
    closeSubscribeDialog,
  }
}

export default useSubscribeDialog
