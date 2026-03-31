/*
 * @Description: 人工装修
 * @version: 1.0
 * @Author: 吴东宇
 * @Date: 2022-09-06 16:08:39
 * @LastEditors: 吴东宇
 * @LastEditTime: 2022-09-06 16:44:03
 */
import {
  decorationManpowerGetBondListByManpowerId,
  getArtificialList,
  getManPowerEnum,
  setManpowerEnabled,
} from '@/api/renovation'
import { getHexAuth } from '@/utils/material/utils'
import { reactive } from 'vue'
import { successMessage } from '@/utils/message'

export function usePerMaterialAdmin() {
  const state = reactive({
    isShowBondAlready: false,
    getHexAuth,
    dialog: {
      visible: false,
      type: '',
      details: {},
    },
    isExportCurrentPage: false, // 正在导出当前页
    listQuery: {
      current: 1,
      size: 20,
      work: '',
      name: '',
      phone: '',
      cno: '',
      code: '',
    },
    total: 0,
    tableData: [],
    detailTableData: [],
    searchEnum: {
      name: '姓名',
      phone: '电话',
      cno: '身份证号',
      code: '编号',
    },
    selectEnum: {
      workList: [],
      bankList: [],
    },
    manPowerDialog: false,
    dialogType: '',
    dialogData: {},
  })

  function initSelectEnum() {
    getManPowerEnum().then((res: any) => {
      state.selectEnum = res.data
    })
  }
  function showBondAlready(row) {
    state.isShowBondAlready = true
    decorationManpowerGetBondListByManpowerId({
      manpowerId: row.id,
    }).then((res: any) => {
      if (res.code === 200) {
        state.detailTableData = res.data
      }
    })
  }
  async function getList() {
    const res: any = await getArtificialList(state.listQuery)

    if (res.code === 200) {
      const { records = [], total = 0 } = res.data
      state.tableData = records
      state.total = total
    }
  }
  // 启用&禁用
  async function onChangeEnable(row: any = {}) {
    const params: any = { id: row.id, flagValid: row.flagValid === 1 ? 0 : 1 }
    const res: any = await setManpowerEnabled(params)
    if (res.code === 200) {
      successMessage('操作成功!')
      getList()
    }
  }
  function onAdd() {
    state.dialogType = 'add'
    state.dialogData = {}
    state.manPowerDialog = true
  }
  function onEdit(row, type) {
    if (type === 'edit') {
      state.dialogType = 'edit'
      state.dialogData = row
      state.manPowerDialog = true
    } else {
      state.dialog.visible = true
      state.dialog.type = type
      state.dialog.details = row
    }
  }
  function onSearch() {
    state.listQuery.current = 1
    getList()
  }
  function onReset() {
    state.listQuery = {
      current: 1,
      size: 20,
      work: '',
      name: '',
      phone: '',
      cno: '',
      code: '',
    }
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
  function validateAuth(type, auth) {
    return getHexAuth(type, auth)
  }

  return {
    state,

    initSelectEnum,
    showBondAlready,
    getList,
    onChangeEnable,
    onAdd,
    onEdit,
    onSearch,
    onReset,
    pageChange,
    sizeChange,
    validateAuth,
  }
}
