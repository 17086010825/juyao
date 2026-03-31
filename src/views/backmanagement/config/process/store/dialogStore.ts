/*
 * @Description: 文件描述
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2022-11-10 13:14:46
 * @LastEditors: 吴东宇
 * @LastEditTime: 2022-11-14 08:25:14
 */
import { defineStore } from 'pinia'
const DIALOG_ENUM = {
  0: '设置审批流程',
  1: '设置审批人',
  2: '条件',
  3: '所选楼盘条件设置',
  4: '申请人条件设置',
  5: '申请人部门条件设置',
}

type DialogEnum = {
  [key in keyof typeof DIALOG_ENUM]: string
}

interface Dialog {
  type: keyof DialogEnum
  typeName: DialogEnum[keyof DialogEnum]
  visible: boolean
}
export const useDialogStore = defineStore('processDialog', () => {
  // 所有弹窗数据
  const dialogStore = reactive<Dialog[]>([
    {
      type: 0,
      typeName: '设置审批流程',
      visible: false,
    },
    {
      type: 1,
      typeName: '设置审批人',
      visible: false,
    },
    {
      type: 2,
      typeName: '条件',
      visible: false,
    },
    {
      type: 3,
      typeName: '所选楼盘条件设置',
      visible: false,
    },
    {
      type: 4,
      typeName: '申请人条件设置',
      visible: false,
    },
    {
      type: 5,
      typeName: '申请人部门条件设置',
      visible: false,
    },
  ])

  /**
   * @desc 弹窗控制
   * @param type 弹窗类型
   * @param visible 开/关闭
   */
  function dialogChange(type: keyof typeof DIALOG_ENUM, visible = false) {
    const item = dialogStore.find((e) => e.type === type)
    item.visible = visible
  }

  /**
   * @desc 根据弹窗类型获取弹窗item
   * @param type 弹窗类型
   */
  function getDialogData(type: keyof typeof DIALOG_ENUM): Dialog {
    return dialogStore.find((e) => e.type === type)
  }

  /**
   * @desc 关闭全部弹窗
   */
  function closeDialog() {
    dialogStore.forEach((e) => {
      e.visible = false
    })
  }

  return {
    dialogStore,

    getDialogData,
    dialogChange,
    closeDialog,
  }
})
