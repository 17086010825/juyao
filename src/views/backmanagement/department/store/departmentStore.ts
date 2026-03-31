/*
 * @Description: 部门管理Store
 * @Version: 1.0
 * @Author: zengxianghui
 * @Date: 2022-09-16 15:06:17
 * @LastEditors: zengxianghui
 * @LastEditTime: 2023-04-25 13:11:34
 */
import { defineStore } from 'pinia'
import { ElMessage, ElMessageBox } from 'element-plus'
import useEnum from '@/hook/useEnum'
import useTableColumns from '@/hook/useTableColumns'
import * as api from '@/api/backmanagement'
import * as commonApi from '@/api/common'
import * as columnApi from '@/api/tableColumns'
import _MessageBox from 'element-plus/es/components/message-box'
import type { Ref } from 'vue'
import type * as DeptType from '@/views/backmanagement/department/types'

const TABLE_COLUMNS_TYPE = 'dept_info'
const { columnList, initTableColumns } = useTableColumns()
const { initEnum, enumMap } = useEnum()

export const useDepartmentStore = defineStore('department', () => {
  const defaultSearchParams = () => {
    return {
      id: '1', // 1：默认查询二级列表
      deptName: null,
      deptType: null,
      deptDate: null,
      deptStartTime: null,
      deptStartTimeEnd: null,
    }
  }

  const deptState = reactive({
    // 用于动态刷新懒加载表格
    tableRef: null,

    // 存储需要动态变更的row, 用于动态刷新懒加载表格(单行刷新)
    refRow: null,

    // 存储需要动态变更的目标row，用于动态刷新懒加载表格(单行：部门移动)
    targetRefRow: null,

    // table checkbox id
    checkedMoveIds: [],

    // table checkbox row
    checkedMoveRows: [],

    maxHeight: 0,
    tableData: [],
    listSearch: defaultSearchParams() as DeptType.ListSearch,
  })

  // 部门信息
  const deptDialogState = reactive({
    id: null,
    type: null as DeptType.OpenDeptDialogType,
    row: null,
    visible: false,
  })

  // 选择成员
  const chooseMemberDialogState = reactive({
    id: null,
    deptName: null,
    visible: false,
  })

  // 部门移动
  const moveDialogState = reactive({
    ids: [],
    type: null as DeptType.OpenMoveDialogType,
    visible: false,
  })

  // 闭店
  const deptCloseDialogState = reactive({
    row: null,
    visible: false,
  })

  // 地图:选择门店坐标
  const mapDialogState = reactive({
    id: null,
    visible: false,
  })

  // 复开
  const deptRestartState = reactive({
    row: null,
    visible: false,
  })

  // 精耕小区
  const deptVillageState = reactive({
    id: null,
    row: {},
    visible: false,
  })

  // 门店历史记录
  const deptHistoryState = reactive({
    id: null,
    visible: false,
  })
  // 主营小区
  const businessState = reactive({
    row: {},
    visible: false,
  })

  /**
   * 设置表格高度
   * @param {(number | Ref<number>)} height
   */
  function setMaxHeight(height: number | Ref<number>) {
    deptState.maxHeight = unref(height)
  }

  /**
   * 初始化列表配置项
   */
  function initColumns() {
    initTableColumns(TABLE_COLUMNS_TYPE)
  }

  function initEnums() {
    initEnum('DeptTypeEnum,DeptNatureEnum')
  }

  /**
   * 更改查询条件
   * @param {*} dateArr
   */
  function handleChangeDate(dateArr) {
    deptState.listSearch.deptStartTime = dateArr[0]
    deptState.listSearch.deptStartTimeEnd = dateArr[1]
  }

  /**
   * 点击查询
   */
  function handleSearch() {
    deptState.listSearch.id = '1'
    getList()
  }

  /**
   * 重置查询条件
   */
  function handleReset() {
    deptState.listSearch = defaultSearchParams()
  }

  /**
   * 打开 新增、编辑、新增下级部门弹窗
   */
  function openDeptDialog(dialog: DeptType.OpenDeptDialog) {
    // 新增下级 刷新当前节点
    if (['add-child'].includes(dialog.type)) {
      deptState.refRow = dialog.row
    }

    // 编辑时，刷新父节点
    if (dialog.type === 'edit') {
      deptState.refRow = dialog.row
    }

    deptDialogState.id = dialog.id || null
    deptDialogState.type = dialog.type
    deptDialogState.row = dialog.row
    deptDialogState.visible = true
  }

  /**
   * 关闭 部门弹窗
   */
  function closeDeptDialog() {
    deptDialogState.id = null
    deptDialogState.type = null
    deptDialogState.row = null
    deptDialogState.visible = false
  }

  /**
   * 打开 选择成员弹窗
   */
  function openChooseMemberDialog(dialog: DeptType.OpenChooseMemberDialog) {
    chooseMemberDialogState.id = dialog.id
    chooseMemberDialogState.deptName = dialog.deptName
    chooseMemberDialogState.visible = true
  }

  /**
   * 关闭 选择成员弹窗
   */
  function closeChooseMemberDialog() {
    chooseMemberDialogState.id = null
    chooseMemberDialogState.deptName = null
    chooseMemberDialogState.visible = false
  }

  /**
   * 打开 部门移动弹窗
   * @param {DeptType.OpenMoveDialog} dialog
   */
  function openMoveDialog(dialog: DeptType.OpenMoveDialog) {
    // 记录原节点row
    if (dialog.type === 'single') {
      deptState.checkedMoveRows = [dialog.row]
    }

    // 勾选前校验
    if (dialog.type === 'batch' && deptState.checkedMoveIds?.length === 0) {
      return ElMessage.error('请先勾选要转移的数据!')
    }
    moveDialogState.ids =
      dialog.type === 'batch' ? deptState.checkedMoveIds : [dialog.ids]
    moveDialogState.type = dialog.type
    moveDialogState.visible = true
  }

  /**
   * 关闭 部门移动弹窗
   */
  function closeDeptMoveDialog() {
    deptState.checkedMoveIds = []
    moveDialogState.ids = null
    moveDialogState.type = null
    moveDialogState.visible = false
  }

  /**
   * 表格单选
   * @param {Array<DeptTableRowType>} selection
   * @param {DeptTableRowType} row
   */
  function handleSelect(
    selection: Array<DeptTableRowType>,
    row: DeptTableRowType,
  ) {
    // 当前勾选row若存在于rows中,则新增勾选，反之取消勾选
    if (selection.map((v) => v.id).includes(row.id)) {
      deptState.checkedMoveIds.push(row.id)
      deptState.checkedMoveRows.push(row)
    } else {
      const removeIndex = deptState.checkedMoveIds.findIndex(
        (v) => v.id === row.id,
      )
      deptState.checkedMoveIds.splice(removeIndex, 1)
      deptState.checkedMoveRows.splice(removeIndex, 1)
    }
  }

  /**
   * 打开 地图选择门店坐标弹窗
   * @param {DeptType.OpenMapDialog} dialog
   */
  function openMapDialog(dialog: DeptType.OpenMapDialog) {
    mapDialogState.id = dialog.id
    mapDialogState.visible = true
  }
  function openDialog(dialog, state) {
    state.id = dialog.id
    state.visible = true
    state.row = dialog.row || {}
  }

  /**
   * 关闭 地图选择门店坐标弹窗
   */
  function closeMapDialog() {
    mapDialogState.id = null
    mapDialogState.visible = false
  }

  /**
   * 部门删除
   * @param {string} id
   * @param {number} version
   */
  async function handleDelete(row: DeptType.TableRow) {
    // 用最新请求的数据来请求删除接口,否则会提示version不同
    const info = await requestDeptInfo(row.id)
    if (info.isLeaf === 0) {
      ElMessageBox.alert('当前部门存在子级部门，不可删除', '提示', {
        confirmButtonText: '关闭',
      })
    } else {
      ElMessageBox.confirm(
        '删除部门后内部成员将不在归属本部门，并且不可恢复，是否继续?',
        '删除',
        {
          confirmButtonText: '确定',
          cancelButtonText: '取消',
          type: 'warning',
        },
      )
        .then(() => {
          deptState.refRow = info
          requestDeleteDept(info.id, info.version)
        })
        .catch()
    }
  }

  /**
   * 打开 闭店弹窗
   * @param {string} id
   */
  function openDeptCloseDialog(row: DeptType.TableRow) {
    deptState.refRow = row
    deptCloseDialogState.row = row
    deptCloseDialogState.visible = true
  }

  /**
   * 关闭 闭店弹窗
   */
  function closeDeptCloseDialog() {
    deptCloseDialogState.row = null
    deptCloseDialogState.visible = false
  }
  /**
   * 关闭弹窗
   */
  function closeDialog(state) {
    state.row = null
    state.visible = false
  }

  /**
   *打开复开弹窗
   * @param {number} id
   */
  function handleRestart(row: DeptType.TableRow) {
    deptState.refRow = row
    deptRestartState.row = row
    deptRestartState.visible = true
  }

  /**
   *关闭复开弹窗
   */
  function closeDeptRestartDialog() {
    deptRestartState.row = null
    deptRestartState.visible = false
  }

  /**
   * 打开精耕小区弹窗
   *
   * @param {string} id
   */
  function openVillageDialog(row: any) {
    deptVillageState.id = row?.id
    deptVillageState.row = row || {}
    deptVillageState.visible = true
  }

  /**
   * 关闭精耕小区弹窗
   */
  function closeVillageDialog() {
    deptVillageState.id = null
    deptVillageState.visible = false
  }

  /**
   * 打开: 门店开店闭店历史记录
   * @param {string} id
   */
  function openHistoryDialog(id: string) {
    deptHistoryState.id = id
    deptHistoryState.visible = true
  }

  /**
   * 关闭: 门店开店闭店历史记录
   */
  function closeHistoryDialog() {
    deptHistoryState.id = null
    deptHistoryState.visible = false
  }

  /**
   * 移动部门: 注意顺序：先删除原节点，在更新目标节点！
   * 动态刷新指定表格的row，刷新逻辑如下：
   * 原节点：需要删除原节点的父节点懒加载数据
   * 目标节点：若目标节点存在子节点，则直接刷新目标节点；若目标节点不存在子节点（即叶子节点），则需要刷新目标节点的父节点
   */
  function dynamicRefreshRows() {
    // 刷新目标节点数据
    const targetNode = deptState.targetRefRow || {}
    console.log('targetNode::::', targetNode)

    // 删除原节点的父节点懒加载数据
    const refreshList = []
    deptState.checkedMoveRows.forEach((originNode) => {
      const parentLazyNodes =
        deptState.tableRef.store.states.lazyTreeNodeMap.value[originNode.pid] ||
        []
      if (parentLazyNodes.length > 0) {
        const deleteIndex = parentLazyNodes.findIndex(
          (n) => n.id === originNode.id,
        )
        parentLazyNodes.splice(deleteIndex, 1)
      }
      if (!refreshList.includes(originNode.pid)) {
        refreshList.push(originNode.pid)
      }
    })

    refreshList.forEach((id) => {
      if (deptState.tableRef.store.states.treeData.value[id]) {
        deptState.tableRef.store.states.treeData.value[id].loaded = false
        deptState.tableRef.store.loadOrToggle({ id })
      }
    })

    if (targetNode.isLeaf) {
      // 父节点是否一级节点,更新一节列表
      if (targetNode.pidRoot === 1) {
        getList()
      } else {
        // 父节点不是一级节点,更新父节点
        if (
          deptState.tableRef.store.states.treeData.value[
            deptState.targetRefRow.pid
          ]
        ) {
          deptState.tableRef.store.states.treeData.value[
            deptState.targetRefRow.pid
          ].loaded = false
          deptState.tableRef.store.loadOrToggle({
            id: deptState.targetRefRow.pid,
          })
        }
      }
    } else {
      // 非叶子节点：刷新目标节点
      if (
        deptState.tableRef.store.states.treeData.value[
          deptState.targetRefRow.id
        ]
      ) {
        deptState.tableRef.store.states.treeData.value[
          deptState.targetRefRow.id
        ].loaded = false
        deptState.tableRef.store.loadOrToggle({ id: deptState.targetRefRow.id })
      }
    }

    // 解决原节点缓存删除顺序导致不更新问题
    getList()

    // 置空
    deptState.checkedMoveRows = []
    deptState.targetRefRow = null
  }

  /**
   * 动态加载节点数据
   * @param {string} id
   */
  function loadOrToggleNode(id: string) {
    deptState.tableRef.store.states.treeData.value[id].loaded = false
    deptState.tableRef.store.loadOrToggle({ id })
    // 置空
    deptState.refRow = null
  }

  /**
   * 获取部门列表 Req
   */
  const getList = async () => {
    deptState.listSearch.id = '1'
    const res: any = await api.getDeptTreeList(deptState.listSearch)
    deptState.tableData = (res.data || []).map((v) => ({
      ...v,
      hasChildren: v.isLeaf === 0,
    }))

    console.log(
      `%c deptState.tableData:`,
      `background: #222; color: #bada55`,
      deptState.tableData,
    )
  }

  // 获取部门树 Req
  const requestDeptTree = async (deptId: string) => {
    const res: any = await commonApi.commonDeptList({ pid: deptId || '1' })
    return (res.data || []).map((v) => ({ ...v, isLeaf: v.isLeaf === 1 }))
  }

  /**
   * 新增部门 Req id=0代表根节点
   * @param {DeptType.addDept} form
   */
  const requestSaveDept = async (form: DeptType.DeptDialogForm) => {
    const operateType = deptDialogState.type
    await api.addDept(form)
    ElMessage.success('操作成功!')
    closeDeptDialog()

    // 新增下级操作
    // 叶子节点：根级：不存在此情形。非根级：判断父节点是否一级节点（备注：根级是0级） 是：更新一节列表 否：更新父节点
    // 非叶子节点: 根级: 不存在此情形;非根级:刷新本节点
    if (operateType === 'add-child') {
      if (deptState.refRow.isLeaf) {
        // 父节点是否一级节点,更新一节列表
        if (deptState.refRow.pidRoot === 1) {
          getList()
        } else {
          // 父节点不是一级节点,更新父节点
          if (
            deptState.tableRef.store.states.treeData.value[deptState.refRow.pid]
          ) {
            loadOrToggleNode(deptState.refRow.pid)
          }
        }
      } else {
        // 非根级: 刷新本节点
        if (
          deptState.tableRef.store.states.treeData.value[deptState.refRow.id]
        ) {
          loadOrToggleNode(deptState.refRow.id)
        }
      }
    }

    // 新增操作
    // 叶子节点: 根级:请求一级列表; 非根级:判断父节点是否一级节点（备注：根级是0级） 是：更新一节列表 否：更新父节点
    // 非叶子节点: 根级: 请求一级列表; 非根:更新本节点
    if (operateType === 'add') {
      if (deptState.refRow.isLeaf) {
        if (deptState.refRow.pid === 0) {
          getList()
        } else {
          if (deptState.refRow.pidRoot === 1) {
            getList()
          } else {
            if (
              deptState.tableRef.store.states.treeData.value[
                deptState.refRow.pid
              ]
            ) {
              loadOrToggleNode(deptState.refRow.pid)
            }
          }
        }
      } else {
        console.log('非叶子结点')
        if (deptState.refRow.pid === 0) {
          getList()
        } else {
          if (
            deptState.tableRef.store.states.treeData.value[deptState.refRow.id]
          ) {
            loadOrToggleNode(deptState.refRow.id)
          }
        }
      }
    }
  }

  /**
   * 根据部门id查询部门信息 Req
   * @param {string} deptId 部门id
   * @return {*}
   */
  const requestDeptInfo = async (deptId: string) => {
    const res: any = await api.getDeptInfo(deptId)
    return res.data || {}
  }

  /**
   * 编辑菜单 Req
   *
   * @param {DeptType.editDept} form
   */
  const requestEditDept = async (form: DeptType.DeptDialogForm) => {
    const operateType = deptDialogState.type
    await api.editDept(form.id, form)
    ElMessage.success('操作成功!')
    closeDeptDialog()

    // 编辑: 编辑的父节点是否是一级列表?是：请求一级列表;否:刷新父级节点
    if (operateType === 'edit') {
      if (deptState.refRow.pidRoot === 1) {
        getList()
      } else {
        if (
          deptState.tableRef.store.states.treeData.value[deptState.refRow.pid]
        ) {
          loadOrToggleNode(deptState.refRow.pid)
        }
      }
    }
  }

  /**
   * 查询当前部门的成员信息 Req
   * @param {string} deptId
   * @return {*} Promise
   */
  const requestDeptMembers = async (deptId: string) => {
    // 已勾选的数据
    const res1: any = await api.checkedDeptUser(deptId)

    // TODO:这块如果是请求两接口，那么需要根据参数来判断
    // 所有的用户数据
    const res2: any = await api.commonUserList()
    // const res2: any = await api.commonUserListNotDept()

    // 设置主键id
    return {
      transferData: res2.data || [],
      transferDefaultChecked: (res1.data || []).map((v) => v.id),
    }
  }

  /**
   * 保存当前部门选择的成员信息 Req
   * @param {string} deptId
   * @param {Array<string>} ids
   */
  const requestDeptChooseMembers = async (
    deptId: string,
    ids: Array<string>,
  ) => {
    await api.deptChooseMembers(deptId, ids)
    ElMessage.success('操作成功!')
    closeChooseMemberDialog()
    getList()
  }

  /**
   *保存部门移动数据 Req
   * @param {*} id
   */
  const requestSaveDeptMove = async (
    params: Array<DeptType.SaveMoveParams>,
  ) => {
    await api.saveDeptMove(params)
    ElMessage.success('操作成功!')
    closeDeptMoveDialog()
    dynamicRefreshRows()
  }

  /**
   * 删除部门Req
   * @param {*} id 部门id
   */
  const requestDeleteDept = async (id, version) => {
    await api.deleteDepartment(id, version)
    ElMessage.success('操作成功!')

    // 删除懒加载的缓存
    const parentLazyNodes =
      deptState.tableRef.store.states.lazyTreeNodeMap.value[
        deptState.refRow.pid
      ] || []
    if (parentLazyNodes.length > 0) {
      const deleteIndex = parentLazyNodes.findIndex(
        (n) => n.id === deptState.refRow.id,
      )
      parentLazyNodes.splice(deleteIndex, 1)
    }

    console.log('deptState.refRow::::', deptState.refRow)

    // 删除的父节点是否是一级列表?是：请求一级列表;否:刷新父级节点
    if (deptState.refRow.pidRoot === 1) {
      getList()
    } else {
      if (
        deptState.tableRef.store.states.treeData.value[deptState.refRow.pid]
      ) {
        loadOrToggleNode(deptState.refRow.pid)
      }
    }
  }

  /**
   * 闭店Req
   * @param {DeptType.closeStore} form
   */
  const requestSaveCloseStore = async (form: DeptType.SaveCloseForm) => {
    await api.closeStore(form.id, form.version, {
      deptStartTime: form.deptStartTime,
    })
    ElMessage.success('操作成功!')
    closeDeptCloseDialog()

    // 闭店的父节点是否是一级列表?是：请求一级列表;否:刷新父级节点
    if (deptState.refRow.pidRoot === 1) {
      getList()
    } else {
      if (
        deptState.tableRef.store.states.treeData.value[deptState.refRow.pid]
      ) {
        loadOrToggleNode(deptState.refRow.pid)
      }
    }
  }

  /**
   *复开Req
   * @param {DeptType.restartStore} form
   */
  const requestSaveRestartStore = async (form: DeptType.SaveRestartForm) => {
    await api.restartStore(form.id, form.version, {
      deptStartTime: form.deptStartTime,
    })
    ElMessage.success('操作成功!')
    closeDeptRestartDialog()

    // 复开的父节点是否是一级列表?是：请求一级列表;否:刷新父级节点
    if (deptState.refRow.pidRoot === 1) {
      getList()
    } else {
      if (
        deptState.tableRef.store.states.treeData.value[deptState.refRow.pid]
      ) {
        loadOrToggleNode(deptState.refRow.pid)
      }
    }
  }

  /**
   *获取当前部门下的精耕小区
   * @param {number} id 部门id
   * @return {*} res.data
   */
  const requestDeptVillage = async (id: number) => {
    const res: any = await api.getDeptVillage(id)
    return res.data
  }

  /**
   * @param {DeptType.deptVillage} form
   */
  const requestSaveDeptVillage = async (row, form: DeptType.deptVillage) => {
    console.log('params:', form)
    console.log(form)
    await api.saveDeptVillage(row, form)
    ElMessage.success('操作成功!')
    closeVillageDialog()
    getList()
  }

  /**
   * 开店/复开记录
   * @param {string} deptId
   * @return {*}
   */
  const requestDeptHistory = async (deptId: string) => {
    const res: any = await api.deptHistoryRecord(deptId)
    return res.data || []
  }

  /**
   * 更新列表配置项
   * @param {TableColumnsType[]} columnsList
   */
  const requestColumnsChange = async (columnsList: TableColumnsType[]) => {
    console.log('params:', columnsList)
    await columnApi.updateMenuColumns(TABLE_COLUMNS_TYPE, columnsList)
    ElMessage.success('操作成功!')
    initColumns()
    getList()
  }

  /**
   * 主营商圈req
   * @param {DeptType.closeStore} form
   */
  const business = async (form: DeptType.SaveCloseForm) => {
    await api.closeStore(form.id, form.version, {
      deptStartTime: form.deptStartTime,
    })
    ElMessage.success('操作成功!')
    closeDeptCloseDialog()

    // 闭店的父节点是否是一级列表?是：请求一级列表;否:刷新父级节点
    if (deptState.refRow.pidRoot === 1) {
      getList()
    } else {
      if (
        deptState.tableRef.store.states.treeData.value[deptState.refRow.pid]
      ) {
        loadOrToggleNode(deptState.refRow.pid)
      }
    }
  }

  return {
    enumMap,
    columnList,
    deptState,
    deptDialogState,
    deptVillageState,
    mapDialogState,
    chooseMemberDialogState,
    deptCloseDialogState,
    businessState,
    moveDialogState,
    deptRestartState,
    deptHistoryState,
    setMaxHeight,
    openDialog,
    initColumns,
    initEnums,
    handleSearch,
    handleReset,
    openDeptDialog,
    openChooseMemberDialog,
    openMapDialog,
    closeMapDialog,
    openHistoryDialog,
    closeHistoryDialog,
    handleSelect,
    openMoveDialog,
    handleDelete,
    handleRestart,
    openVillageDialog,
    handleChangeDate,
    closeDeptDialog,
    closeDeptMoveDialog,
    closeChooseMemberDialog,
    openDeptCloseDialog,
    closeDeptCloseDialog,
    closeDeptRestartDialog,
    closeVillageDialog,
    getList,
    requestDeptTree,
    requestSaveDept,
    requestDeptInfo,
    requestEditDept,
    requestDeptMembers,
    requestDeptChooseMembers,
    requestSaveDeptMove,
    requestSaveCloseStore,
    requestSaveRestartStore,
    requestDeptVillage,
    requestSaveDeptVillage,
    requestColumnsChange,
    requestDeptHistory,
    business,
    closeDialog,
  }
})
