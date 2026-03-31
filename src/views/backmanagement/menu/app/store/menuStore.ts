/*
 * @Description: APP store
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-10-27 09:50:47
 * @LastEditors: zengxianghui1
 * @LastEditTime: 2022-10-27 11:19:56
 */
import { defineStore } from 'pinia'
import { ElMessage, ElMessageBox } from 'element-plus'
import type { Ref } from 'vue'
import * as api from '@/api/backmanagement'
import type * as MenuType from '@/views/backmanagement/menu/app/types'

export const useMenuStore = defineStore('appMenu', () => {
  const menuState = reactive({
    maxHeight: 0,
    tableData: [],
    menuDialog: false,
    dialogType: null as MenuType.MenuDialogType,
    dialogId: null,
  })

  const menuDialogState = reactive({
    id: null,
    type: null as MenuType.MenuDialogType,
    visible: false,
  })

  /**
   * 设置表格高度
   * @param {(number | Ref<number>)} height
   */
  function setMaxHeight(height: number | Ref<number>) {
    menuState.maxHeight = unref(height)
  }

  /**
   * 新增&&编辑 菜单
   */
  function openMenuDialog(dialog: MenuType.OpenMenuDialog) {
    menuDialogState.id = dialog.id || null
    menuDialogState.type = dialog.type
    menuDialogState.visible = true
  }

  /**
   * 关闭 菜单Dialog
   */
  function closeMenuDialog() {
    menuDialogState.id = null
    menuDialogState.type = null
    menuDialogState.visible = false
  }

  /**
   * 删除菜单
   * @param {string} menuId 菜单id
   */
  function handleDelete(menuId: string, version: number) {
    ElMessageBox.confirm('确认删除该数据吗?', '删除', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    })
      .then(() => {
        requestDeleteMenu(menuId, version)
      })
      .catch()
  }

  /**
   * 获取菜单列表
   */
  const getTree = async () => {
    const res: any = await api.appMenuList()
    menuState.tableData = res.data || []
  }

  /**
   * 新增一级菜单
   * @param {MenuType.MenuDialogForm} form
   */
  const requestAddMenu = async (form: MenuType.MenuDialogForm) => {
    await api.addAppMenu(form)
    ElMessage.success('操作成功!')
    closeMenuDialog()
    getTree()
  }

  /**
   * 新增下级菜单
   * @param {MenuType.MenuDialogForm} form
   */
  const requestAddChildMenu = async (form: MenuType.MenuDialogForm) => {
    await api.addAppChildMenu(form)
    ElMessage.success('操作成功!')
    closeMenuDialog()
    getTree()
  }

  /**
   * 根据id获取菜单信息
   * @param {number} menuId 菜单id
   * @return {*}
   */
  const requestMenuInfo = async (menuId: string) => {
    const res: any = await api.getAppMenuInfo(menuId)
    return res.data || {}
  }

  /**
   * 修改菜单信息
   * @param {MenuType.MenuDialogForm} form
   */
  const requestEditMenu = async (id: string, form: MenuType.MenuDialogForm) => {
    await api.editAppMenu(id, form)
    ElMessage.success('操作成功!')
    closeMenuDialog()
    getTree()
  }

  /**
   * 删除菜单Req
   * @param {string} menuId
   */
  const requestDeleteMenu = async (menuId: string, version: number) => {
    await api.deleteMenu(menuId, version)
    ElMessage.success('操作成功!')
    getTree()
  }

  return {
    setMaxHeight,
    getTree,
    menuState,
    menuDialogState,
    openMenuDialog,
    closeMenuDialog,
    handleDelete,
    requestAddMenu,
    requestAddChildMenu,
    requestMenuInfo,
    requestEditMenu,
  }
})
