/*
 * @Description: 物料管理
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2022-09-05 09:59:06
 * @LastEditors: 吴东宇
 * @LastEditTime: 2022-09-07 13:47:39
 */
import { computed, onMounted, reactive, watch } from 'vue'
import { getHexAuth } from '@/utils/material/utils'
import { deleteMaterial, getMaterialList, getTreeList, revokeEditMaterial } from '@/api/renovation'
import { ElMessageBox } from 'element-plus'
import { successMessage } from '@/utils/message'
export function useMaterialAdmin(pageType = true) {
  const initListQuery = () => ({
    type: pageType ? 1 : 2, // 1:主材, 2：轻辅
    current: 1,
    size: 20,
    pid: '',
    name: '',
    brand: '',
    contacts: '',
  })

  const state = reactive({
    tableData: [], // 三级表格数据
    total: 0,
    listQuery: {
      type: pageType ? 1 : 2, // 1:主材, 2：轻辅
      current: 1,
      size: 20,
      pid: '',
      name: '',
      brand: '',
      contacts: '',
    },
    firstLevelData: {} as any, // 一级菜单data
    secondLevelData: {} as any, // 二级菜单data
    firstLevelChecked: {} as any, // 当前一级菜单选中data
    secondLevelChecked: {} as any, // 当前二级菜单选中data

    editGoodsDialog: false, // 三级物料修改操作

    editMaterialDialog: false, // 一级二级树相关操作
    dialogType: '' as 'firstAdd' | 'firstEdit' | 'secondAdd' | 'secondEdit',
    dialogData: {},
  })

  const firstLevelList = computed(() => state.firstLevelData.list)
  const secondLevelList = computed(() => state.secondLevelData.list)

  /**
   * @desc  查三级数据列表
   */
  const getList = async () => {
    const res: any = await getMaterialList(state.listQuery)
    if (res.code === 200) {
      const { records = [], total = 0 } = res.data
      state.tableData = records
      state.total = total
    }
  }

  /**
   * 页面初始化 （初始化一级和二级菜单）
   */
  const initialize = async () => {
    await initFirstList()
    await initSecondList()
  }

  /**
   * 初始化一级菜单
   */
  const initFirstList = async () => {
    const res: any = await getTreeList({ pid: pageType ? 1 : 2, tier: 2 })
    if (res.code === 200) {
      const data = res.data || {}
      if (data.list && data.list.length > 0) {
        state.firstLevelChecked = data.list[0] || {}
      }
      state.firstLevelData = data
    }
  }
  /**
   * 初始化二级菜单
   */
  const initSecondList = async () => {
    const { list = [] } = state.firstLevelData
    const pid = state.firstLevelChecked.id || (list[0] || {}).id
    if (pid) {
      const res: any = await getTreeList({ pid, tier: 3 })
      if (res.code === 200) {
        const secondTreeList = res.data.list || []
        const defaultTreeId = (secondTreeList[0] || {}).id || ''
        const currentTreeId = state.secondLevelChecked.id || defaultTreeId

        // 二级树无选中状态时，默认选中第一个
        if (!state.secondLevelChecked.id) {
          state.secondLevelChecked = secondTreeList[0] || {}
        }

        // 请求三级列表数据
        state.listQuery.pid = currentTreeId
        state.secondLevelData = res.data
      }
    }
  }

  /**
   * @desc 点击一级菜单
   * @param record 一级菜单item
   */
  const onFirstLevelClick = (record = {}) => {
    state.firstLevelChecked = record
    state.secondLevelChecked = {}
    initSecondList()
  }
  /**
   * @desc 点击二级菜单
   * @param record 二级菜单item
   */
  const onSecondLevelClick = (record: any = {}) => {
    state.secondLevelChecked = record
    state.listQuery.pid = record.id
  }
  /**
   * @desc 添加/修改  一级/二级菜单 打开弹窗
   * @param type dialog类型
   * @param row dialog数据
   */
  const onEditTree = (type, row = {}) => {
    state.dialogType = type
    state.dialogData = row
    state.editMaterialDialog = true
  }
  /**
   * @desc 新增/修改 一级/二级菜单 完成之后初始化菜单
   */
  const editTreeDetermine = () => {
    switch (state.dialogType) {
      case 'firstAdd':
      case 'firstEdit':
        initFirstList()
        break
      case 'secondAdd':
      case 'secondEdit':
        initSecondList()
    }
    state.editMaterialDialog = false
  }
  /**
   * @desc 新增/修改 物料（三级） 打开弹窗
   * @param type
   * @param row
   */
  const onEditGoods = (type, row = {}) => {
    state.dialogType = type
    state.dialogData = row
    state.editGoodsDialog = true
  }
  /**
   * @desc物料删除操作
   * @param type
   * @param row
   */
  const onDeleteTree = (type: 'firstDelete' | 'secondDelete', row: any = {}) => {
    ElMessageBox.confirm(`是否确认删除该${pageType ? '主材' : '轻辅'}?`, '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    })
      .then(() => {
        deleteMaterial({ id: row.id }).then((res: any) => {
          if (res.code === 200) {
            successMessage('操作成功')

            // 判断删除的是选中的一级节点
            if (state.firstLevelChecked.id === row.id) {
              // state.firstLevelChecked = this.$options.data().firstLevelChecked
              state.firstLevelChecked = {}
            }
            // 判断删除的是选中的二级节点
            if (state.secondLevelChecked.id === row.id) {
              // this.secondLevelChecked = this.$options.data().secondLevelChecked
              state.secondLevelChecked = {}
            }

            // 仅刷新一级菜单
            if (type === 'firstDelete') initFirstList()

            // 仅刷新二级菜单
            if (type === 'secondDelete') initSecondList()
          }
        })
      })
      .catch(() => ({}))
  }
  /**
   * @desc 撤销更改
   * @param row
   */
  const onRevoke = (row: any = {}) => {
    ElMessageBox.confirm('是否确认撤销更改?', '提示', {
      confirmButtonText: '确定',
      cancelButtonText: '取消',
      type: 'warning',
    }).then(() => {
      revokeEditMaterial({ id: row.id }).then((res: any) => {
        if (res.code === 200) {
          successMessage('操作成功')
          getList()
        }
      })
    })
  }
  /**
   * @desc 重置
   */
  const onReset = () => {
    // this.listQuery = this.$options.data().listQuery
    Object.assign(state.listQuery, initListQuery())
  }
  /**
   * @desc 页码更新
   * @param data
   */
  const pageChange = (data) => {
    state.listQuery.current = data
    getList()
  }
  /**
   * @desc 每页展示数量更新
   * @param data
   */
  const sizeChange = (data) => {
    state.listQuery.size = data
    getList()
  }
  /**
   * @desc 按钮权限判断
   * @param type
   * @param auth
   * @return {Boolean}
   */
  const validateAuth = (type, auth) => {
    return getHexAuth(type, auth)
    // return true
  }

  return {
    state,
    firstLevelList,
    secondLevelList,
    // methods
    getList,
    onFirstLevelClick,
    onSecondLevelClick,
    onEditTree,
    editTreeDetermine,
    onEditGoods,
    onDeleteTree,
    onRevoke,
    onReset,
    pageChange,
    sizeChange,
    validateAuth,
    initialize,
  }
}
