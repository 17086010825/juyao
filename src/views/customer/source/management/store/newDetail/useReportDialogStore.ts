/*
 * @Description: 新房报备dialog
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-11-16 16:29:58
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2022-11-22 12:59:34
 */
import { defineStore } from 'pinia'
import { ElMessage, ElMessageBox } from 'element-plus'
import * as api from '@/api/customer'

interface OpenDialog {
  id: string
  type: 'add' | 'edit'
}

export const useReportDialogStore = defineStore('customerReportDialogStore', () => {
  const reportDialog = reactive({
    id: null,
    type: null as 'add' | 'edit',
    visible: false,
    // 报备楼盘l
    buildingList: [],
    // 报备客户信息
    customerList: [],
  })

  /**
   * 打开弹窗
   * @param {string} id
   */
  function openReportDialog(dialog: OpenDialog) {
    reportDialog.id = dialog.id
    reportDialog.type = dialog.type
    reportDialog.visible = true
  }

  /**
   * 关闭弹窗
   */
  function closeReportDialog() {
    reportDialog.id = null
    reportDialog.type = null
    reportDialog.visible = false
  }

  /**
   * 获取客源报备信息REQ
   * @param {string} id 需求id
   */
  const getReportInfo = async (id: string) => {
    const res: any = await api.getNewHouseReportDetail(id)
    // reportDialog.buildingList = res.data || {}
    // TODO:拼接list数据结构
    reportDialog.buildingList = [
      {
        id: '1',
        url: 'https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg',
        title: '长春国际影城',
        JS: '2/3/4/6+室',
        JMMin: '90',
        JMMax: '100',
        QY: '长春市-二道区-阳光华尔街去B区',
        DJMin: '9280',
        DJMax: '12900',
      },
      {
        id: '2',
        url: 'https://fuss10.elemecdn.com/e/5d/4a731a90594a4af544c0c25941171jpeg.jpeg',
        title: '长春国际影城',
        JS: '2/3/4/6+室',
        JMMin: '90',
        JMMax: '100',
        QY: '长春市-二道区-阳光华尔街去C区',
        DJMin: '9280',
        DJMax: '12900',
      },
    ]
    reportDialog.customerList = []
  }

  /**
   * 新房报备REQ
   * @param {object} form
   */
  const requestSaveNewHouseReport = async (form: object, emits) => {
    await api.saveNewHouseReport(form)
    ElMessage.success('操作成功!')
    closeReportDialog()
    emits('close')
  }

  return {
    reportDialog,
    openReportDialog,
    closeReportDialog,
    getReportInfo,
    requestSaveNewHouseReport,
  }
})
