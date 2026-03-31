/*
 * @Description: Do not edit
 * @Date: 2023-02-21 15:00:12
 * @LastEditors: sunye
 * @LastEditTime: 2023-04-06 08:50:43
 * @FilePath: \juyao-business\src\views\house\rent\detail\store\useOperateBarStore.ts
 */
import { defineStore } from 'pinia'
import { ElMessage, ElMessageBox } from 'element-plus'
import * as api from '@/api/house/rent/operate'
import { operationButtonPermission } from '@/api/house/rent/detail'
import useValidateFormTip from '@/views/house/rent/list/hook/useValidateFormTip'
import { useRentDetailStore } from '@/views/house/rent/detail/store/useRentDetailStore'

const { validateOpenHouse } = useValidateFormTip()
//TODO:刷新房源详情，总函数刷新
const { queryDetails } = useRentDetailStore()

// 是否确认弹窗
export function handleConfirm(title, text) {
  return ElMessageBox({
    title,
    message: h('p', null, [h('p', { style: 'text-align:center' }, text)]),
    showCancelButton: true,
    confirmButtonText: '确定',
    cancelButtonText: '取消',
    beforeClose: (action, instance, done) => {
      if (action === 'confirm') {
        done()
      } else {
        done()
      }
    },
  })
}
export const useOperateBarStore = defineStore('operateBar', () => {
  const barState = reactive({
    info: {} as any,
    upList: [], //按钮列表
    loading: false,
    remindList: [], //提醒列表数组
  })
  const dialogState = reactive({
    changeTipsDialog: false,
    changeInfoDialog: false,
    openDialog: false,
    errorDialog: false,
    errorMessage: '',
    comebackDialog: false,
    noticeRevokeDialog: false,
    changeStatusDialog: false,
    complaintDialog: false,
    calculatorDialog: false,
    followDialog: false,
    tabaoInfo: {},
    reminders: false,
  })
  /* 获取按钮操作权限 */
  const getBtnPermissions = async () => {
    const res = await operationButtonPermission(barState.info.id)
    barState.upList = res.data.pcUpList || []
  }
  /* 操作公共函数 */
  const commonFun = (code, row) => {
    switch (code) {
      // 修改
      case 2:
        handleOpenEditHouseDialog(row.openDialog, {
          type: 'edit',
          purpose: row.purpose,
          houseId: row.houseId,
        })
        break
      case 7:
        // 变更状态
        dialogState.changeStatusDialog = true
        break
      case 8:
        // 翻盘
        dialogState.comebackDialog = true
        break
      case 9:
        // 通知撤单
        cancelOrder(code)
        break
      case 10:
        // 取消撤单
        cancelOrder(code)
        break
      case 12:
        // 推送58
        pushFiveEight()
        break
      case 13:
        // 取消58
        cancelFiveEight()
        break
      case 14:
        // 推送幸福里
        inHappy()
        break
      case 15:
        // 取消幸福里
        outHappy()
        break
      case 17:
        // 置顶
        toTop(code)
        break
      case 18:
        // 取消置顶
        toTop(code)
        break
      case 19:
        // 公私盘转换
        publicPrivate(code)
        break
      case 22:
        // 设置新装房
        newFitment(code)
        break
      case 23:
        // 取消新装房
        newFitment(code)
        break
      case 24:
        // 举报
        dialogState.complaintDialog = true
        break
      case 25:
        // 限时闪卖
        break
      case 26:
        // 成交
        break
      case 30:
        // 申请审核
        application()
        break
      case 31:
        // 删除房源
        deleteHouse()
        break
      case 32:
        // 收藏
        collection('收藏')
        break
      case 33:
        // 取消收藏
        collection('取消收藏')
        break
      case 34:
        // 写跟进
        dialogState.followDialog = true
        break
      case 35:
        // 淘宝
        taoBao()
        break
      // 开盘
      case 36:
        handleOpenHouseDialog(row.openDialog, {
          type: 'open-edit',
          purpose: row.purpose,
          houseId: row.houseId,
        })
        break
      // 设置提醒
      case 38:
        dialogState.reminders = true
        break
    }
  }
  /* 推送58 */
  const pushFiveEight = () => {
    handleConfirm('推送58', '是否确认推送58？').then((action) => {
      ElMessage.success('操作成功')
    })
  }
  /* 取消58 */
  const cancelFiveEight = () => {
    handleConfirm('取消58', '是否确认取消58？').then((action) => {
      ElMessage.success('操作成功')
    })
  }
  /* 推送幸福里 */
  const inHappy = () => {
    handleConfirm('推送幸福里', '是否确认推送幸福里？').then((action) => {
      ElMessage.success('操作成功')
    })
  }
  /* 取消幸福里 */
  const outHappy = () => {
    handleConfirm('取消幸福里', '是否确认取消幸福里？').then((action) => {
      ElMessage.success('操作成功')
    })
  }

  /* 去淘宝 */
  const taoBao = () => {
    api.taobaoFrontVerify(barState.info.id).then((res) => {
      // 淘宝失败提示错误信息
      if (!res.data.flagSucceed) {
        dialogState.errorMessage = res.data.errorHint
        dialogState.errorDialog = true
        return
      } else {
        // 判断是否需要修改
        if (res.data.flagNeedEdit) {
          dialogState.changeInfoDialog = true
          dialogState.tabaoInfo = res.data
        } else {
          // 不需要修改直接淘宝
          directTaobao()
        }
      }
    })
  }
  /* 直接淘宝 */
  const directTaobao = () => {
    api.directTaobao(barState.info.id).then((res) => {
      ElMessage.success('淘宝成功')
      queryDetails(barState.info.id)
    })
  }

  /* 设置取消新房 */
  const newFitment = (code) => {
    const text = code === 22 ? '设置新装房' : '取消新装房'
    handleConfirm(text, '是否确认' + text).then((action) => {
      const request =
        code === 22
          ? api.turnOnNewDecoration(barState.info.id)
          : api.cancelNewDecoration(barState.info.id)
      request.then((res) => {
        ElMessage.success(`操作成功`)
        queryDetails(barState.info.id)
        getBtnPermissions(barState.info.id)
      })
    })
  }

  /**
   * 修改房源操作
   * @param {*} openDialog
   * @param {*} row
   */
  const handleOpenEditHouseDialog = (openDialog, row) => {
    openDialog('RentHouseDialog', {
      type: row.type,
      purpose: row.purpose,
      houseId: row.houseId,
    })
  }

  /* 收藏 */
  const collection = (text) => {
    handleConfirm(text, '是否确认' + text).then(() => {
      api.houseFavorite(barState.info.id).then((res) => {
        ElMessage.success(text + '成功')
        queryDetails(barState.info.id)
        getBtnPermissions(barState.info.id)
      })
    })
  }

  /* 公私盘转换 */
  const publicPrivate = (code) => {
    // 根据详情内容，判断类型是公盘还是私盘 1：私盘 2：公盘
    const type = barState.info.ifPublic
    const text = type === 1 ? '公盘' : '私盘'
    handleConfirm(text, '是否确认将房源转为' + text + '?').then((action) => {
      const request =
        type === 1
          ? api.convertToCompanyOffer(barState.info.id)
          : api.convertToPrivate(barState.info.id)
      request.then((res) => {
        if (res.data.flagSucceed) {
          ElMessage.success(`转为${text}成功`)
          ElMessage.success('操作成功')
          queryDetails(barState.info.id)
          getBtnPermissions(barState.info.id)
        } else {
          dialogState.errorMessage = text + `已达上限`
          dialogState.errorDialog = true
        }
      })
    })
  }

  /* 修改信息 */
  const infoSubmit = (form) => {
    dialogState.changeTipsDialog = false
  }

  /**
   * 开盘操作
   * @param {*} openDialog
   * @param {*} row
   */
  const handleOpenHouseDialog = (openDialog, row) => {
    validateOpenHouse(openDialog, row.houseId, (data) => {
      openDialog('OpenApplication', {
        type: data.type,
        flagNeedEdit: data.flagNeedEdit,
        flagEditVillage: data.flagEditVillage,
        flagEditTung: data.flagEditTung,
        purpose: row.purpose,
        houseId: row.houseId,
      })
    })
  }

  // 开盘：无变动按钮
  // const openHandel = () => {
  //   dialogState.errorMessage = `他人开盘审核中...`
  //   dialogState.errorDialog = true
  // }

  /* 翻盘 */
  const comeback = () => {
    dialogState.comebackDialog = true
  }
  /* 通知，取消通知撤单 */
  const cancelOrder = (code) => {
    if (code === 9) {
      dialogState.noticeRevokeDialog = true
    } else {
      handleConfirm('取消通知撤单', '是否确认取消通知撤单?').then((action) => {
        api.cancelCancellation(barState.info.id).then((res) => {
          ElMessage.success('取消通知撤单成功')
          queryDetails(barState.info.id)
          getBtnPermissions()
        })
      })
    }
  }

  /* 申请审核 */
  const application = () => {
    handleConfirm('审核申请', '确认重新申请审核吗？').then((action) => {
      api.applyCheck(barState.info.id).then((res) => {
        ElMessage.success('重新申请审核成功')
        queryDetails(barState.info.id)
        getBtnPermissions(barState.info.id)
      })
    })
  }
  /* 置顶，取消置顶 */
  const toTop = (code) => {
    const text = code === 17 ? '置顶' : '取消置顶'
    let request = code === 17 ? api.onTop : api.cancelTop
    handleConfirm(text, '确认' + text + '房源吗？').then((action) => {
      request(barState.info.id).then(() => {
        ElMessage.success(text + '成功')
        queryDetails(barState.info.id)
        getBtnPermissions(barState.info.id)
      })
    })
  }
  /* 删除 */
  const deleteHouse = () => {
    handleConfirm('删除', '确认删除房源吗？').then((action) => {
      api.deleteHouse(barState.info.id).then((res) => {
        ElMessage.success('操作成功')
        queryDetails(barState.info.id)
      })
    })
  }

  /* 设置提醒 */
  const setReminders = () => {
    dialogState.reminders = true
  }

  //获取图标
  const getIcons = (type) => {
    let str = ''
    switch (type) {
      case 2:
        str = 'updateInfo'
        break
      case 7:
        str = 'changeStatus'
        break
      case 8:
        str = 'comeback'
        break
      case 9:
        str = 'followUp'
        break
      case 10:
        str = 'followUp'
        break
      case 12:
        str = 'guarantee'
        break
      case 13:
        str = 'guarantee'
        break
      case 14:
        str = 'xingFuLi'
        break
      case 15:
        str = 'xingFuLi'
        break
      case 17:
        str = 'top'
        break
      case 18:
        str = 'top'
        break
      case 19:
        str = 'conversion'
        break
      case 22:
        str = 'newFitment'
        break
      case 23:
        str = 'newFitment'
        break
      case 24:
        str = 'complaint'
        break
      case 25:
        str = 'quickDeal'
        break
      case 30:
        str = 'application'
        break
      case 31:
        str = 'deleteHouse'
        break
      case 32:
        str = 'collection'
        break
      case 33:
        str = 'collection'
        break
      case 34:
        str = 'followUp'
        break
      case 35:
        str = 'inTaoBao'
        break
      case 36:
        str = 'openHouse'
        break
      // 设置提醒
      case 38:
        str = 'calculator'
        break
    }
    return str
  }
  /* 获取提醒列表 */
  const getRemindList = async () => {
    const res = await api.remindList(barState.info.id)
    barState.remindList = res.data || []
    barState.remindList?.forEach((i) => {
      i.disabled = true
    })
  }
  return {
    barState,
    dialogState,
    getIcons,
    commonFun,
    getRemindList,
  }
})
