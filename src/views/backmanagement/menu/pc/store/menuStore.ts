/*
 * @Description:
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-09-14 17:04:57
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-24 21:37:44
 */
import { defineStore } from 'pinia'
import { ElMessage, ElMessageBox } from 'element-plus'
import type { Ref } from 'vue'
import * as api from '@/api/backmanagement'
import type * as MenuType from '@/views/backmanagement/menu/pc/types'

export const useMenuStore = defineStore('menu', () => {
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
    console.log('click................', dialog)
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
    ElMessageBox.confirm('确认删除该菜单吗?', '删除', {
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
  const getData = async () => {
    const res: any = await api.menuList()
    menuState.tableData = res.data || []
  }

  /**
   * 新增一级菜单
   * @param {MenuType.AddMenu} form
   */
  const requestAddMenu = async (form: MenuType.AddMenu) => {
    console.log(`%c params:`, `background: #222; color: #bada55`, form)
    await api.addMenu(form)
    ElMessage.success('操作成功!')
    closeMenuDialog()
    getData()
  }

  /**
   * 新增下级菜单
   * @param {MenuType.AddChildMenu} form
   */
  const requestAddChildMenu = async (form: MenuType.AddChildMenu) => {
    // console.log('params:', form)
    console.log(`%c params:`, `background: #222; color: #bada55`, form)
    await api.addChildMenu(form)
    ElMessage.success('操作成功!')
    closeMenuDialog()
    getData()
  }

  /**
   * 根据id获取菜单信息
   * @param {number} menuId 菜单id
   * @return {*}
   */
  const requestMenuInfo = async (menuId: number) => {
    const res: any = await api.getMenuInfo(menuId)
    return res.data || {}
  }

  /**
   * 修改菜单信息
   * @param {MenuType.EditMenu} form
   */
  const requestEditMenu = async (form: MenuType.EditMenu) => {
    await api.editMenu(form)
    ElMessage.success('操作成功!')
    closeMenuDialog()
    getData()
  }

  /**
   * 删除菜单Req
   * @param {string} menuId
   */
  const requestDeleteMenu = async (menuId: string, version: number) => {
    await api.deleteMenu(menuId, version)
    ElMessage.success('操作成功!')
    getData()
  }

  return {
    setMaxHeight,
    getData,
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
