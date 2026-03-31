/*
 * @Description: 报备Dialog
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-22 09:51:44
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2023-01-03 18:02:29
 */
import { ElMessage, ElMessageBox } from 'element-plus'
import * as api from '@/api/customer'
import type * as CustomerType from '@/views/customer/source/management/types'

const useReportDialog = () => {
  const reportDialog = reactive({
    // 默认报备楼盘
    houseList: [] as CustomerType.ReportHouseList[],
    // 默认看房人信息
    watcherList: [] as CustomerType.ReportCustomer[],
  })

  /**
   * 设置默认报备楼盘
   * @param {*} houseId
   */
  const setDefaultHouseList = async (houseId: string) => {
    const res: any = await api.getNewHouseInfo(houseId)
    const data = res.data || {}

    // TODO:zxh UI要默认缺省图，以及将该配置放到全局
    const defaultCover = 'https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg'
    reportDialog.houseList.push({
      id: data.id,
      url: data.houseCover || defaultCover,
      title: data.villageName,
      room: data.room,
      areaMin: data.areaMin,
      areaMax: data.areaMax,
      address: data.address,
      priceMin: data.priceMin,
      priceMax: data.priceMax,
    })
  }

  /**
   * 设置默认看房人信息（新房业务记录-编辑报备）
   * @param {string} id
   */
  const setDefaultEditReportInfo = async (id: string) => {
    const res: any = await api.getNewHouseReportInfo(id)
    const data = res.data || {}
    reportDialog.watcherList = [
      {
        // 前端key
        key: Date.now(),
        // 1: 本人 2：配偶 3：亲属 4：朋友 5：授权委托人
        watcherRelationType: data.watcherRelationType,
        // 看房人
        watcherName: data.watcherName,
        // 看房人性别
        watcherSex: data.watcherSex,
        // 看房人电话
        watcherTel: data.watcherTel,
        // 身份证
        watcherIdCard: data.watcherIdCard,
        // 版本号
        version: data.version,
      },
    ]
  }

  /**
   * 设置默认看房人信息（客源需求中中-报备）
   * @param {string} guestId
   */
  const setDefaultCustomerInfo = async (guestId: string) => {
    const res: any = await api.getCustomerInfo(guestId, 1)
    const data = res.data || {}
    const selfTel = data.guestTel || []

    // 匹配房源+报备操作，默认填充本人客源信息
    reportDialog.watcherList.push({
      // 前端key
      key: Date.now(),
      // 1: 本人 2：配偶 3：亲属 4：朋友 5：授权委托人
      watcherRelationType: 1,
      // 看房人
      watcherName: data.guestName || null,
      // 看房人性别
      watcherSex: data.guestSex || null,
      // guestTel第一条代表本人电话
      watcherTel: selfTel[0]?.guestTel || null,
      // 身份证
      watcherIdCard: data.guestIdCard || null,
      // 版本号
      version: 0,
    })
  }

  const closeReportDialog = (emits) => {
    emits('close')
  }

  /**
   * 新房报备REQ
   * @param {object} form
   */
  const requestSaveNewHouseReport = async (form: object, emits) => {
    await api.saveNewHouseReport(form)
    ElMessage.success('操作成功!')
    emits('submit')
  }

  /**
   * 编辑新房报备
   * @param {object} form
   * @param {*} emits
   */
  const requestUpdateNewHouseReport = async (listId: string, form: object, emits) => {
    await api.updateNewHouseReport(listId, form)
    ElMessage.success('操作成功!')
    emits('submit')
  }

  return {
    reportDialog,
    closeReportDialog,
    setDefaultEditReportInfo,
    setDefaultHouseList,
    setDefaultCustomerInfo,
    requestSaveNewHouseReport,
    requestUpdateNewHouseReport,
  }
}

export default useReportDialog
