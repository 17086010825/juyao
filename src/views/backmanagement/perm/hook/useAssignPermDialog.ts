/*
 * @Description: 数据权限-分配数据权限
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2023-01-29 14:43:47
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-03-26 14:42:54
 */
import type * as PermType from '@/views/backmanagement/perm/types'
import { ElMessage } from 'element-plus'
import * as api from '@/api/backmanagement'

const useAssignPermDialog = (firstStyleRef) => {
  const permState = reactive({
    // 左侧菜单树
    leftMenuTree: [],
    // 当前选中的树Node
    activeNode: null,
    // 当前选择节点表单样式类型
    activePermDataType: null,
    // 右侧选中的权限数据
    activeTypeDatas: {} as PermType.MenuTreeTypeDatas,
    // tabListData
  })

  /**
   * 关闭分配权限弹窗
   * @param {*} emits
   */
  function closeAssignPermDialog(emits) {
    emits('close')
  }

  // 点击左侧按钮，反显右侧勾选数据
  function handleMenuClick(node: PermType.MenuTree) {
    const styleDict = {
      1: setFirstStyle,
      2: setSecondStyle,
      3: setThirdStyle,
      4: setFourthStyle,
      5: setFifthStyle,
      6: setSixthStyle,
      7: setSeventhStyle,
      8: setEighthStyle,
      9: setNinthStyle,
      10: setTenthStyle,
      11: setEleventhStyle,
      12: setTwelfthStyle,
      13: setThirteenthStyle,
      14: setFourteenthStyle,
    }

    // 菜单无数据权限配置
    if (node.menuType === 1) return

    permState.activePermDataType = null

    permState.activeNode = node

    nextTick(() => {
      // 设置表单样式
      styleDict[node.permDataType](node)
    })
  }

  /**
   * 权限表单：常规样式
   * @param {PermType.MenuTree} node
   */
  function setFirstStyle(node: PermType.MenuTree) {
    permState.activePermDataType = 1
  }

  /**
   * 权限表单：二手房源-仅商圈
   * @param {PermType.MenuTree} node
   */
  function setSecondStyle(node: PermType.MenuTree) {
    permState.activePermDataType = 2
  }

  /**
   * 权限表单：二手房源-常规+商圈
   * @param {PermType.MenuTree} node
   */
  function setThirdStyle(node: PermType.MenuTree) {
    permState.activePermDataType = 3
  }

  /**
   * 权限表单：二手房源-状态分页无人员
   * @param {PermType.MenuTree} node
   */
  function setFourthStyle(node: PermType.MenuTree) {
    permState.activePermDataType = 4
  }

  /**
   * 权限表单：二手房源-状态分页
   * @param {PermType.MenuTree} node
   */
  function setFifthStyle(node: PermType.MenuTree) {
    permState.activePermDataType = 5
  }

  /**
   * 权限表单：新房-仅楼盘
   * @param {PermType.MenuTree} node
   */
  function setSixthStyle(node: PermType.MenuTree) {
    permState.activePermDataType = 6
  }

  /**
   * 权限表单：新房
   * @param {PermType.MenuTree} node
   */
  function setSeventhStyle(node: PermType.MenuTree) {
    permState.activePermDataType = 7
  }

  /**
   * 权限表单：交易
   * @param {PermType.MenuTree} node
   */
  function setEighthStyle(node: PermType.MenuTree) {
    permState.activePermDataType = 8
  }

  /**
   * 权限表单：新房平台
   * @param {PermType.MenuTree} node
   */
  function setNinthStyle(node: PermType.MenuTree) {
    permState.activePermDataType = 9
  }

  /**
   * 权限表单：限时闪卖交易
   * @param {PermType.MenuTree} node
   */
  function setTenthStyle(node: PermType.MenuTree) {
    permState.activePermDataType = 10
  }

  /**
   * 权限表单：交易(仅交易创建人)
   * @param {PermType.MenuTree} node
   */
  function setEleventhStyle(node: PermType.MenuTree) {
    permState.activePermDataType = 11
  }

  /**
   * 权限表单：交易(交易创建人+业务项目单分成人)
   * @param {PermType.MenuTree} node
   */
  function setTwelfthStyle(node: PermType.MenuTree) {
    permState.activePermDataType = 12
  }

  /**
   * 权限表单：交易(业务项目单创建人)
   * @param {PermType.MenuTree} node
   */
  function setThirteenthStyle(node: PermType.MenuTree) {
    permState.activePermDataType = 13
  }

  /**
   * 权限表单：交易(业务项目单创建人+业务项目单分成人)
   * @param {PermType.MenuTree} node
   */
  function setFourteenthStyle(node: PermType.MenuTree) {
    permState.activePermDataType = 14
  }

  /**
   * 获取左侧菜单树
   * @param {PermType.AssignPermDialogType} type
   * @param {string} id
   */
  const requestMenuTree = async (
    type: PermType.AssignPermDialogType,
    id: string,
  ) => {
    const fetchMenuTreeFun =
      type === 'pc' ? api.permMenuTree : api.appPermMenuTree
    const res: any = await fetchMenuTreeFun(id)
    permState.leftMenuTree = res.data || []
  }

  /**
   * PC: 保存-菜单分配
   * @param {string} permId
   * @param {PermType.SaveAssignPerm} data
   */
  const requestSaveAssignPerm = async (
    permId: string,
    data: PermType.SaveAssignPerm[],
    emits,
  ) => {
    console.log('params:', { permId, data })
    await api.saveAssignPerm(permId, data)
    ElMessage.success('操作成功!')
    emits('submit')
  }

  /**
   * App: 保存-菜单分配
   * @param {string} permId
   * @param {PermType.SaveAssignPerm} data
   */
  const requestSaveAppAssignPerm = async (
    permId: string,
    data: PermType.SaveAssignPerm[],
    emits,
  ) => {
    console.log('params:', { permId, data })
    await api.saveAppAssignPerm(permId, data)
    ElMessage.success('操作成功!')
    emits('submit')
  }

  return {
    permState,
    requestMenuTree,
    requestSaveAssignPerm,
    requestSaveAppAssignPerm,
    handleMenuClick,
    closeAssignPermDialog,
  }
}

export default useAssignPermDialog
